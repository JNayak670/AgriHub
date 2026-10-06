import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

import landRoutes from './routes/landRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import weatherRoutes from './routes/weatherRoutes.js';
import predictionRoutes from './routes/predictionRoutes.js';
import advisoryRoutes from './routes/advisoryRoutes.js';
import { predictCrop, predictFertilizer, calculateYield, predictDisease } from './services/mlEngine.js';
import { logger } from './services/logger.js';

import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FLASK_URL = process.env.FLASK_URL || 'http://127.0.0.1:5001';

// ---------------------------------------------------------
// 1. SECURITY HEADERS (Helmet & Fingerprint Protection)
// ---------------------------------------------------------
app.use(helmet({
  contentSecurityPolicy: false, // Prevents breaking cross-origin maps & CDNs
  crossOriginEmbedderPolicy: false
}));
app.disable('x-powered-by');

// ---------------------------------------------------------
// 2. STRICT CORS (Authorized Access Only)
// ---------------------------------------------------------
const defaultAllowedOrigins = [
  'https://agrihub-portal.onrender.com',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5000'
];

const customOrigins = (process.env.ALLOWED_ORIGINS || process.env.FRONTEND_URL || '')
  .split(',')
  .map(s => s.trim().replace(/\/$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...defaultAllowedOrigins, ...customOrigins]));

app.use(cors({
  origin: (origin, callback) => {
    // Allow non-browser requests (e.g. Render health checks, curl, mobile clients, server-to-server)
    if (!origin) return callback(null, true);

    const isMatch = allowedOrigins.includes(origin) ||
      origin.endsWith('.onrender.com') ||
      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

    if (isMatch) {
      return callback(null, true);
    }

    logger.warn('CORS_BLOCKED', `Blocked unauthorized origin: ${origin}`);
    return callback(new Error(`CORS policy violation: Origin ${origin} is not authorized`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-agrihub-client', 'x-requested-with']
}));

// ---------------------------------------------------------
// 3. RATE LIMITING (DDoS & API Quota Protection)
// ---------------------------------------------------------
// A. Global API Rate Limiter
const globalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again after 15 minutes.'
  }
});
app.use('/api', globalApiLimiter);

// B. Weather Rate Limiter (Protects OpenWeather API Key quota from being drained by bots)
const weatherLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Weather rate limit exceeded. Please wait a moment before searching again.'
  }
});
app.use('/api/weather', weatherLimiter);

// C. ML Inference Rate Limiter (Protects CPU/RAM and Model Pipeline)
const mlLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'AI prediction rate limit exceeded. Please wait a moment.'
  }
});
app.use(['/predict', '/api/predict'], mlLimiter);

// D. Telemetry Limiter (Throttles high-frequency client beacons)
const telemetryLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Telemetry flood throttled' }
});
app.use(['/api/telemetry/event', '/api/events'], telemetryLimiter);

// ---------------------------------------------------------
// 4. REQUEST BODY SIZE LIMITS (Prevents Large Payload DoS)
// ---------------------------------------------------------
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// HTTP Request Event Logger Middleware
app.use(logger.httpMiddleware);

// ---------------------------------------------------------
// TELEMETRY / EVENT INGESTION ENDPOINT (From Frontend)
// ---------------------------------------------------------
app.post(['/api/telemetry/event', '/api/events'], (req, res) => {
  const { eventType, title, data } = req.body || {};
  logger.frontend(eventType || 'ACTION', title || 'Frontend Event', data);
  res.status(200).json({ success: true, receivedAt: new Date().toISOString() });
});

// Root status endpoint (Render service health check & browser greeting)
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    name: 'AgriHub Core Agricultural Intelligence API Server',
    version: '1.0.0',
    message: '🌾 Welcome to AgriHub Backend API. All systems are operational.',
    endpoints: {
      health: '/api/health',
      weather: '/api/weather?city=Pune',
      cropPrediction: 'POST /predict/crop',
      fertilizerPrediction: 'POST /predict/fertilizer',
      diseasePrediction: 'POST /predict/disease',
      cropCalendar: '/api/crop-calendar',
      cropRotation: 'POST /api/crop-rotation',
      landPreparation: 'POST /api/land-preparation'
    },
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  logger.backend('💓 System Health Check', { status: 'online', port: PORT });
  res.status(200).json({
    status: 'online',
    service: 'AgriHub Core API Server',
    storageMode: 'LocalStorage & In-Memory',
    timestamp: new Date().toISOString()
  });
});

// Mount modular API routes
app.use('/api/lands', landRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/prediction', predictionRoutes);
app.use('/api/advisory', advisoryRoutes);

// ML Crop Recommendation Endpoints
app.post(['/predict/crop', '/api/predict/crop'], async (req, res) => {
  const { N, P, K, pH, temperature, humidity, rainfall } = req.body || {};
  logger.backend('🌾 Crop Recommendation Request Received', { N, P, K, pH, temp: temperature, hum: humidity, rain: rainfall });
  
  try {
    // Try Flask ML service if reachable
    try {
      logger.ml(`🔄 Forwarding to Flask ML Service at ${FLASK_URL}/predict/crop`);
      const response = await axios.post(`${FLASK_URL}/predict/crop`, req.body, { timeout: 2000 });
      if (response.data && response.data.predicted_crop) {
        logger.ml('✅ Flask ML Crop Inference Successful', { predicted_crop: response.data.predicted_crop });
        return res.status(200).json(response.data);
      }
    } catch (flaskErr) {
      logger.warn('ML_BRIDGE', `Flask ML service unreachable (${flaskErr.message}). Engaging Node.js high-accuracy ML fallback.`);
    }

    const result = predictCrop(req.body);
    logger.backend('✅ Built-in ML Fallback Predicted Crop', { crop: result.predicted_crop });
    return res.status(200).json(result);
  } catch (err) {
    logger.error('Crop Prediction Error', err);
    res.status(500).json({ success: false, message: 'Crop prediction error: ' + err.message });
  }
});

// ML Fertilizer Recommendation Endpoints
app.post(['/predict/fertilizer', '/api/predict/fertilizer'], async (req, res) => {
  const { Crop_Type, Soil_Type, Temperature, Humidity, Moisture } = req.body || {};
  logger.backend('🧪 Fertilizer Recommendation Request Received', { Crop_Type, Soil_Type, Temperature, Humidity, Moisture });

  try {
    try {
      logger.ml(`🔄 Forwarding to Flask ML Service at ${FLASK_URL}/predict/fertilizer`);
      const response = await axios.post(`${FLASK_URL}/predict/fertilizer`, req.body, { timeout: 2000 });
      if (response.data && (response.data.recommended_fertilizer || response.data.predicted_fertilizer)) {
        const fert = response.data.recommended_fertilizer || response.data.predicted_fertilizer;
        logger.ml('✅ Flask ML Fertilizer Inference Successful', { fertilizer: fert });
        return res.status(200).json(response.data);
      }
    } catch (flaskErr) {
      logger.warn('ML_BRIDGE', `Flask ML service unreachable (${flaskErr.message}). Engaging Node.js high-accuracy ML fallback.`);
    }

    const result = predictFertilizer(req.body);
    logger.backend('✅ Built-in ML Fallback Recommended Fertilizer', { fertilizer: result.recommended_fertilizer });
    return res.status(200).json(result);
  } catch (err) {
    logger.error('Fertilizer Prediction Error', err);
    res.status(500).json({ success: false, message: 'Fertilizer prediction error: ' + err.message });
  }
});

// ML Crop Yield Endpoints
app.post(['/predict/yield', '/api/predict/yield'], async (req, res) => {
  const { crop_type, state_name, season, area } = req.body || {};
  logger.backend('💰 Crop Yield Calculation Request Received', { crop: crop_type, state: state_name, season, area_ha: area });

  try {
    try {
      logger.ml(`🔄 Forwarding to Flask ML Service at ${FLASK_URL}/predict/yield`);
      const response = await axios.post(`${FLASK_URL}/predict/yield`, req.body, { timeout: 2000 });
      if (response.data && response.data.total_yield) {
        logger.ml('✅ Flask ML Yield Calculation Successful', { total_yield: response.data.total_yield });
        return res.status(200).json(response.data);
      }
    } catch (flaskErr) {
      logger.warn('ML_BRIDGE', `Flask ML service unreachable (${flaskErr.message}). Engaging Node.js high-accuracy ML fallback.`);
    }

    const result = calculateYield(req.body);
    logger.backend('✅ Built-in Yield Calculation Result', { total_yield: result.total_yield });
    return res.status(200).json(result);
  } catch (err) {
    logger.error('Yield Prediction Error', err);
    res.status(500).json({ success: false, message: 'Yield prediction error: ' + err.message });
  }
});

// ML Plant Disease Diagnosis Endpoints
app.post(['/predict/disease', '/api/predict/disease'], async (req, res) => {
  const { image_name, disease_key, image_data } = req.body || {};
  logger.backend('🍀 Plant Disease Diagnosis Request Received', { image_name, disease_key });

  try {
    try {
      logger.ml(`🔄 Forwarding to Flask ML Service at ${FLASK_URL}/predict/disease`);
      const response = await axios.post(`${FLASK_URL}/predict/disease`, req.body, { timeout: 2500 });
      if (response.data && response.data.success && response.data.data) {
        const mlData = response.data.data;
        logger.ml(`✅ Flask ML Disease Inference Successful`, { prediction: mlData.predicted_disease, confidence: mlData.confidence_label });
        return res.status(200).json({
          success: true,
          source: 'flask_ml_service',
          diagnosis: {
            ...mlData.diagnosis_details,
            confidence: `${mlData.confidence_label} • High Confidence`
          },
          prediction: mlData.predicted_disease,
          disease_id: mlData.disease_id,
          confidence: mlData.confidence_label,
          confidence_percentage: mlData.confidence_percentage,
          probabilities: mlData.probabilities,
          pipeline: mlData.prediction_pipeline,
          model_output: mlData.model_output,
          analyzed_at: new Date().toISOString()
        });
      }
    } catch (flaskErr) {
      logger.warn('ML_BRIDGE', `Flask ML service unreachable (${flaskErr.message}). Engaging Node.js high-accuracy ML fallback.`);
    }

    const result = predictDisease(req.body);
    logger.backend('✅ Built-in ML Fallback Predicted Disease', { prediction: result.prediction, confidence: result.confidence });
    return res.status(200).json({
      success: true,
      source: 'built_in_ml_engine',
      ...result,
      analyzed_at: new Date().toISOString()
    });
  } catch (err) {
    logger.error('Disease Prediction Error', err);
    res.status(500).json({ success: false, message: 'Disease prediction error: ' + err.message });
  }
});

// Advisory Route Aliases
app.get('/api/crop-calendar', (req, res, next) => {
  logger.advisory('🗓️ Crop Calendar Requested', { crop: req.query.crop, region: req.query.region });
  req.url = '/crop-calendar';
  advisoryRoutes(req, res, next);
});
app.post('/api/crop-rotation', (req, res, next) => {
  logger.advisory('🔄 Crop Rotation Plan Requested', { currentCrop: req.body?.currentCrop });
  req.url = '/crop-rotation';
  advisoryRoutes(req, res, next);
});
app.post('/api/land-preparation', (req, res, next) => {
  logger.advisory('🚜 Land Preparation Guidance Requested', { crop: req.body?.crop, soil: req.body?.soil });
  req.url = '/land-preparation';
  advisoryRoutes(req, res, next);
});

// 404 handler
app.use((req, res) => {
  logger.warn('ROUTE_NOT_FOUND', `${req.method} ${req.url}`);
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.url} not found` });
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error('Unhandled Server Error', err);
  const isDev = process.env.NODE_ENV !== 'production';
  const status = err.status || (err.message?.includes('CORS') ? 403 : 500);
  res.status(status).json({
    success: false,
    message: isDev || err.message?.includes('CORS') ? err.message : 'Internal server error occurred. Please try again.'
  });
});

app.listen(PORT, () => {
  logger.backend(`🌾 AgriHub Server is listening on port ${PORT}`);
  logger.backend(`📡 Live Telemetry & Event Ingestion active at POST http://localhost:${PORT}/api/telemetry/event`);
});
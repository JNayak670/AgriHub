import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

import landRoutes from './routes/landRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import weatherRoutes from './routes/weatherRoutes.js';
import predictionRoutes from './routes/predictionRoutes.js';
import advisoryRoutes from './routes/advisoryRoutes.js';
import { predictCrop, predictFertilizer, calculateYield } from './services/mlEngine.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FLASK_URL = process.env.FLASK_URL || 'http://localhost:5001';

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

console.log('🌾 AgriHub Server: Running in standalone LocalStorage & in-memory mode (No MongoDB dependency).');

// Health check endpoint
app.get('/api/health', (req, res) => {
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
  try {
    // Try Flask ML service if reachable
    try {
      const response = await axios.post(`${FLASK_URL}/predict/crop`, req.body, { timeout: 2000 });
      if (response.data && response.data.predicted_crop) {
        return res.status(200).json(response.data);
      }
    } catch {
      // Fallback to built-in ML engine
    }

    const result = predictCrop(req.body);
    return res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Crop prediction error: ' + err.message });
  }
});

// ML Fertilizer Recommendation Endpoints
app.post(['/predict/fertilizer', '/api/predict/fertilizer'], async (req, res) => {
  try {
    try {
      const response = await axios.post(`${FLASK_URL}/predict/fertilizer`, req.body, { timeout: 2000 });
      if (response.data && (response.data.recommended_fertilizer || response.data.predicted_fertilizer)) {
        return res.status(200).json(response.data);
      }
    } catch {
      // Fallback to built-in ML engine
    }

    const result = predictFertilizer(req.body);
    return res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Fertilizer prediction error: ' + err.message });
  }
});

// ML Crop Yield Endpoints
app.post(['/predict/yield', '/api/predict/yield'], async (req, res) => {
  try {
    try {
      const response = await axios.post(`${FLASK_URL}/predict/yield`, req.body, { timeout: 2000 });
      if (response.data && response.data.total_yield) {
        return res.status(200).json(response.data);
      }
    } catch {
      // Fallback to built-in ML engine
    }

    const result = calculateYield(req.body);
    return res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Yield prediction error: ' + err.message });
  }
});

// Advisory Route Aliases
app.get('/api/crop-calendar', (req, res, next) => {
  req.url = '/crop-calendar';
  advisoryRoutes(req, res, next);
});
app.post('/api/crop-rotation', (req, res, next) => {
  req.url = '/crop-rotation';
  advisoryRoutes(req, res, next);
});
app.post('/api/land-preparation', (req, res, next) => {
  req.url = '/land-preparation';
  advisoryRoutes(req, res, next);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.url} not found` });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.stack);
  res.status(500).json({ success: false, message: 'Internal server error: ' + err.message });
});

app.listen(PORT, () => {
  console.log(`🌾 AgriHub Server is listening on port ${PORT}`);
});
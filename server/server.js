// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. Initialize Express App FIRST
const app = express();

// 2. Middlewares
app.use(cors());
app.use(express.json());

// 3. Import Routes
const landRoutes = require('./routes/landRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const predictionRoutes = require('./routes/predictionRoutes');
const weatherRoutes = require('./routes/weatherRoutes'); // Added weather route

// 4. Mount API Routes (Now 'app' is fully initialized and ready)
app.use('/api/lands', landRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/prediction', predictionRoutes);
app.use('/api/weather', weatherRoutes); // Mounted successfully!

// 5. Database Connection
const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agrihub';

mongoose.connect(dbURI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

  
// 6. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Node server running on port ${PORT}`));

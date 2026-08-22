import express from 'express';
import { getPrediction } from '../controllers/predictionController.js';

const router = express.Router();

router.post('/recommend', getPrediction);

export default router;
import express from 'express';
import {
  createLand,
  getUserLands,
  updateLand,
  deleteLand
} from '../controllers/landController.js';

const router = express.Router();

router.post('/', createLand);
router.get('/user/:userId', getUserLands);
router.put('/:id', updateLand);
router.delete('/:id', deleteLand);

export default router;
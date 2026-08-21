const express = require('express');
const router = express.Router();
const {
  createLand,
  getUserLands,
  updateLand,
  deleteLand
} = require('../controllers/landController');

router.post('/', createLand);
router.get('/user/:userId', getUserLands);
router.put('/:id', updateLand);
router.delete('/:id', deleteLand);

module.exports = router;
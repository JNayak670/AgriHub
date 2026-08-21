const express = require('express');
const router = express.Router();
const axios = require('axios');

// POST /api/advisory
router.post('/', async (req, res) => {
  try {
    // Forward the request to your Python Flask service (usually running on port 5001)
    const response = await axios.post('http://localhost:5001/api/advisory', req.body);
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Node-to-Flask Advisory Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to communicate with ML advisory service' });
  }
});

module.exports = router;
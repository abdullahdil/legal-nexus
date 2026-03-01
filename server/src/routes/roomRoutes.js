const express = require('express');
const { getRooms, createRoom } = require('../controllers/roomController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getRooms);
router.post('/', protect, createRoom); // Admin only

module.exports = router;

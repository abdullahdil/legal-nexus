const express = require('express');


const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const { getLawyers, searchLawyers } = require('../controllers/userController');

router.get('/lawyers', protect, getLawyers);
router.get('/search', searchLawyers);

module.exports = router;

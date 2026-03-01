const express = require('express');
const { getBareActs, createBareAct, getCaseLaws, createCaseLaw } = require('../controllers/researchController');
const { protect } = require('../middleware/authMiddleware');

const multer = require('multer');
const path = require('path');

const router = express.Router();

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});
const upload = multer({ storage });

router.get('/acts', getBareActs);
router.post('/acts', protect, upload.single('file'), createBareAct);
router.get('/caselaws', getCaseLaws);
router.post('/caselaws', protect, createCaseLaw); // Admin only in real app

module.exports = router;

const express = require('express');
const multer = require('multer');
const path = require('path');
const { getAllCases, createCase, getCaseById, uploadDocument } = require('../controllers/caseController');
const { protect } = require('../middleware/authMiddleware');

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

router.get('/', protect, getAllCases);
router.post('/', protect, createCase);
router.get('/:id', protect, getCaseById);
router.post('/:id/documents', protect, upload.single('file'), uploadDocument);
router.patch('/:id/status', protect, require('../controllers/caseController').updateCaseStatus);

module.exports = router;

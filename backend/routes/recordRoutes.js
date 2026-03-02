const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getRecords, uploadRecord } = require('../controllers/recordController');
const { protect } = require('../middleware/authMiddleware');

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = file.originalname ? path.extname(file.originalname) : '.pdf';
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});

const upload = multer({ storage: storage });

router.get('/', protect, getRecords);
router.post('/upload', protect, upload.single('file'), uploadRecord);

module.exports = router;

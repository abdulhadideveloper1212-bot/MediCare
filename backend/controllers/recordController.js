const Record = require('../models/Record');

// @desc    Get all user records
// @route   GET /api/records
// @access  Private
exports.getRecords = async (req, res) => {
    try {
        const records = await Record.find({ user: req.user.id }).sort({ uploadedAt: -1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Upload a new record
// @route   POST /api/records/upload
// @access  Private
exports.uploadRecord = async (req, res) => {
    try {
        const { title } = req.body;
        console.log(`Upload attempt: ${title}`);

        if (!req.file) {
            console.log('Upload failed: No file provided');
            return res.status(400).json({ message: 'Please upload a file' });
        }

        const record = await Record.create({
            user: req.user.id,
            title,
            fileUrl: `/uploads/${req.file.filename}`
        });

        console.log(`Upload success: ${record.title}`);
        res.status(201).json(record);
    } catch (error) {
        console.error(`Upload error: ${error.message}`);
        res.status(400).json({ message: error.message });
    }
};

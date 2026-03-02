const express = require('express');
const router = express.Router();
const {
    bookAppointment,
    getUpcomingAppointments,
    getAppointmentHistory
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/book', protect, bookAppointment);
router.get('/upcoming', protect, getUpcomingAppointments);
router.get('/history', protect, getAppointmentHistory);

module.exports = router;

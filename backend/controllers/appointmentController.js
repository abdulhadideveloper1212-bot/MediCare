const Appointment = require('../models/Appointment');

// @desc    Book an appointment
// @route   POST /api/appointments/book
// @access  Private
exports.bookAppointment = async (req, res) => {
    try {
        const { doctorName, date, time } = req.body;

        // Check for clash: Same doctor, same date, same time
        const clash = await Appointment.findOne({
            doctorName,
            date: new Date(date),
            time
        });

        if (clash) {
            return res.status(400).json({ message: 'Slot unavailable' });
        }

        const appointment = await Appointment.create({
            user: req.user.id,
            doctorName,
            date,
            time
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get upcoming appointments
// @route   GET /api/appointments/upcoming
// @access  Private
exports.getUpcomingAppointments = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const appointments = await Appointment.find({
            user: req.user.id,
            date: { $gte: today }
        }).sort({ date: 1, time: 1 });

        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get appointment history
// @route   GET /api/appointments/history
// @access  Private
exports.getAppointmentHistory = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const appointments = await Appointment.find({
            user: req.user.id,
            date: { $lt: today }
        }).sort({ date: -1, time: -1 });

        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

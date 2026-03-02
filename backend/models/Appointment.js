const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    doctorName: {
        type: String,
        required: [true, 'Please add a doctor name']
    },
    date: {
        type: Date,
        required: [true, 'Please add a date']
    },
    time: {
        type: String,
        required: [true, 'Please add a time']
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
        default: 'Pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// To facilitate clash prevention indexing (doctorName + date + time should be unique if we want strict prevention at DB level, 
// but we will implement it in the controller logic as requested)
module.exports = mongoose.model('Appointment', appointmentSchema);

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    customerPhone: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true }, // Store as string "19:00" or Date, simpler as string for prompt flow? Let's use Date objects properly in logic, but schema can be flexible or strict. 
    // Let's use a combined bookingDateTime if possible, or separate.
    // Flow: "What date?" -> "What time?"
    guests: { type: Number, required: true },
    status: {
        type: String,
        enum: ['PENDING', 'CONFIRMED', 'CANCELLED'],
        default: 'PENDING'
    },
    createdAt: { type: Date, default: Date.now }
});

const TableBooking = mongoose.model('TableBooking', bookingSchema);

module.exports = TableBooking;

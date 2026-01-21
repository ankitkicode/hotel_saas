const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    phone: { type: String, required: true, unique: true },
    state: { type: String, default: 'START' }, // e.g., 'MENU_FLOW', 'ORDER_ADD', etc.
    data: { type: mongoose.Schema.Types.Mixed, default: {} }, // temporary storage for cart, booking details
    updatedAt: { type: Date, default: Date.now, expires: 900 } // TTL 15 mins
});

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;

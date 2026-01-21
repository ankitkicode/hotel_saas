const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    menuItem: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
        // Note: Reference to MenuItem embedded in Category. 
        // For simplicity we might just store name/price snapshot here or ID if we flatten 
    },
    name: String, // Store snapshot
    price: Number, // Store snapshot
    quantity: { type: Number, required: true, min: 1 }
});

const orderSchema = new mongoose.Schema({
    customerPhone: { type: String, required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    status: {
        type: String,
        enum: ['NEW', 'ACCEPTED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'],
        default: 'NEW'
    },
    createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;

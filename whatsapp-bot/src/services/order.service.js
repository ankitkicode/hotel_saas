const Order = require('../db/models/Order');

const createOrder = async (customerPhone, items, totalAmount) => {
    const order = new Order({
        customerPhone,
        items,
        totalAmount,
        status: 'NEW'
    });
    return await order.save();
};

const updateOrderStatus = async (orderId, status) => {
    return await Order.findByIdAndUpdate(orderId, { status }, { new: true });
};

const getOrderById = async (orderId) => {
    return await Order.findById(orderId);
};

const getOrdersByPhone = async (phone) => {
    return await Order.find({ customerPhone: phone }).sort({ createdAt: -1 });
};

module.exports = {
    createOrder,
    updateOrderStatus,
    getOrderById,
    getOrdersByPhone
};

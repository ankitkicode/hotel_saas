const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true }
});

const menuCategorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: String,
    items: [menuItemSchema]
});

const MenuCategory = mongoose.model('MenuCategory', menuCategorySchema);

module.exports = MenuCategory;

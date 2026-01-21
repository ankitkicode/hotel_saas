const MenuCategory = require('../db/models/Menu');

const getCategories = async () => {
    return await MenuCategory.find({}, 'name description');
};

const getItemsByCategory = async (categoryId) => {
    const category = await MenuCategory.findById(categoryId);
    return category ? category.items : [];
};

const getMenuItemById = async (itemId) => {
    // Search across all categories to find the item.
    // Since items are embedded, this is a bit tricky with simple findById unless we flatten or use aggregate.
    // For MVP/simple schema:
    const category = await MenuCategory.findOne({ 'items._id': itemId });
    if (category) {
        return category.items.id(itemId);
    }
    return null;
};

module.exports = {
    getCategories,
    getItemsByCategory,
    getMenuItemById
};

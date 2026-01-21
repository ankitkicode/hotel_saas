require('dotenv').config();
const mongoose = require('mongoose');
const MenuCategory = require('./src/db/models/Menu');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        await MenuCategory.deleteMany({});

        const categories = [
            {
                name: 'Starters',
                description: 'Appetizers to start your meal',
                items: [
                    { name: 'Paneer Tikka', price: 250, description: 'Grilled cottage cheese', isAvailable: true },
                    { name: 'Chicken Wings', price: 300, description: 'Spicy chicken wings', isAvailable: true }
                ]
            },
            {
                name: 'Main Course',
                description: 'Hearty meals',
                items: [
                    { name: 'Butter Chicken', price: 400, description: 'Creamy chicken curry', isAvailable: true },
                    { name: 'Dal Makhani', price: 200, description: 'Slow cooked lentils', isAvailable: true },
                    { name: 'Naan', price: 40, description: 'Tandoori bread', isAvailable: true }
                ]
            }
        ];

        await MenuCategory.insertMany(categories);
        console.log('Menu Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();

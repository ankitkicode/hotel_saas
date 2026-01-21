require('dotenv').config();
const app = require('./app');
const connectDB = require('./db');

const PORT = process.env.PORT || 3000;

// Connect to Database and start server
const startServer = async () => {
    if (process.env.MONGODB_URI) {
        await connectDB();
    }

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();

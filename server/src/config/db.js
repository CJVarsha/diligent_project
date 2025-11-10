module.exports = {
    connectDB: async () => {
        try {
            const mongoose = require('mongoose');
            const dbURI = process.env.MONGODB_URI || 'your_mongodb_connection_string_here';
            await mongoose.connect(dbURI, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });
            console.log('MongoDB connected successfully');
        } catch (error) {
            console.error('MongoDB connection failed:', error.message);
            process.exit(1);
        }
    }
};
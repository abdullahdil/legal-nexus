require('dotenv').config();
const connectDB = require('./config/db');

const test = async () => {
    try {
        await connectDB();
        console.log('Test Connection Successful');
        process.exit(0);
    } catch (err) {
        console.error('Test Connection Failed', err);
        process.exit(1);
    }
};

test();

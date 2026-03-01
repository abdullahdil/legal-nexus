const mongoose = require('mongoose');
const User = require('./src/models/User'); // Load User model
const Case = require('./src/models/Case');
require('dotenv').config();

const seedHearings = async () => {
    try {
        const uri = process.env.DATABASE_URL;
        console.log('URI Type:', typeof uri);
        console.log('URI Length:', uri ? uri.length : 0);
        console.log('Attempting to connect...');

        await mongoose.connect(uri);
        console.log('MongoDB Connected');

        const cases = await Case.find({});
        console.log(`Found ${cases.length} cases`);

        for (const c of cases) {
            // Generate random future date for next hearing (within 30 days)
            const daysUntilNext = Math.floor(Math.random() * 30) + 1;
            const nextHearing = new Date();
            nextHearing.setDate(nextHearing.getDate() + daysUntilNext);

            c.nextHearingDate = nextHearing;

            // Generate 1-3 past proceedings
            const numProceedings = Math.floor(Math.random() * 3) + 1;
            c.proceedings = [];

            for (let i = 0; i < numProceedings; i++) {
                const pastDate = new Date();
                pastDate.setDate(pastDate.getDate() - (i + 1) * 15); // spaced out by 15 days

                c.proceedings.push({
                    hearingDate: pastDate,
                    orderText: `Hearing held. Argument heard regarding ${['maintainability', 'evidence', 'final arguments'][i % 3]}.`,
                    judgeName: 'Justice Ayesha Malik',
                    nextDate: i === 0 ? nextHearing : pastDate // Link the last one to current next
                });
            }
            // Sort proceedings by date descending
            c.proceedings.sort((a, b) => b.hearingDate - a.hearingDate);

            await c.save();
            console.log(`Updated case ${c.title} with next hearing ${nextHearing.toDateString()}`);
        }

        console.log('Seed completed');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedHearings();

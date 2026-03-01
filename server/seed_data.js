const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const BareAct = require('./src/models/BareAct');
const CaseLaw = require('./src/models/CaseLaw');
const Election = require('./src/models/Election');

dotenv.config({ path: './server/.env' });

const seedData = async () => {
    try {
        await connectDB();
        console.log('MongoDB Connected');

        // Clear existing data (optional, but good for repeatable tests)
        await BareAct.deleteMany({});
        await CaseLaw.deleteMany({});
        await Election.deleteMany({});
        console.log('Cleared existing data');

        // Seed Bare Acts
        const bareActs = [
            { title: 'Pakistan Penal Code, 1860', category: 'Criminal', isMajorAct: true, description: 'The main criminal code of Pakistan.' },
            { title: 'Code of Civil Procedure, 1908', category: 'Civil', isMajorAct: true, description: 'Procedural law for civil courts.' },
            { title: 'Qanun-e-Shahadat Order, 1984', category: 'Evidence', isMajorAct: true, description: 'Law of Evidence.' },
            { title: 'Family Courts Act, 1964', category: 'Family', isMajorAct: false, description: 'Law regarding family courts.' },
        ];
        await BareAct.insertMany(bareActs);
        console.log('Bare Acts seeded');

        // Seed Case Laws
        const caseLaws = [
            {
                title: 'State vs. Ahmed Khan',
                citation: '2023 SCMR 1234',
                court: 'Supreme Court',
                date: new Date('2023-05-15'),
                summary: 'Detailed judgment regarding bail in non-bailable offenses where further inquiry is needed.',
                keywords: ['Criminal', 'Bail', 'Murder']
            },
            {
                title: 'Fatima Bibi vs. Province of Punjab',
                citation: 'PLD 2022 Lahore 456',
                court: 'Lahore High Court',
                date: new Date('2022-11-20'),
                summary: 'Constitutional petition regarding inheritance rights of women under Islamic Law.',
                keywords: ['Civil', 'Inheritance', 'Women Rights']
            },
        ];
        await CaseLaw.insertMany(caseLaws);
        console.log('Case Laws seeded');

        // Seed Elections
        const elections = [
            {
                title: 'Punjab Bar Council Election 2024',
                description: 'Annual election for the Punjab Bar Council.',
                type: 'Provincial',
                startDate: new Date(), // Starts now
                endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Ends in 7 days
                isActive: true,
                candidates: [
                    { name: 'Adv. Ali Raza', position: 'Chairman' },
                    { name: 'Adv. Sara Khan', position: 'Vice Chairman' }
                ]
            },
            {
                title: 'Lahore High Court Bar Association Election',
                description: 'Election for the LHCBA executive committee.',
                type: 'Bar Association',
                startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // Starts in 10 days
                endDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
                isActive: false, // Not active yet
                candidates: []
            }
        ];
        await Election.insertMany(elections);
        console.log('Elections seeded');

        console.log('Seeding Completed');
        process.exit();
    } catch (error) {
        console.error('Seeding Failed:', error);
        process.exit(1);
    }
};

seedData();

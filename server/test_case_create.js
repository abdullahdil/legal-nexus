const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

const runTest = async () => {
    try {
        const email = `case_test_${Date.now()}@example.com`;

        console.log(`Registering user: ${email}`);
        await axios.post(`${API_URL}/auth/register`, {
            name: 'Case Test User',
            email: email,
            password: 'password123',
            role: 'lawyer'
        });

        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: email,
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Login successful.');

        const config = { headers: { Authorization: `Bearer ${token}` } };

        const payload = {
            title: "Final Stress Test Case",
            caseNumber: `CASE-${Date.now()}`,
            court: "Supreme Court",
            description: "Type: Criminal, Client: Test Client, Opponent: Test Opponent",
            status: "active"
            // MISSING: clientDetails, opponentDetails
        };

        console.log('Sending Payload:', payload);

        const res = await axios.post(`${API_URL}/cases`, payload, config);
        console.log('Case Created:', res.data);

    } catch (error) {
        console.error('Test Failed:', error.message);
        if (error.response) {
            console.error('Data:', error.response.data);
        }
    }
};

runTest();

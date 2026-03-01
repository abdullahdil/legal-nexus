const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

const runVerification = async () => {
    try {
        console.log('Starting Verification...');

        // 0. Register (since DB is empty)
        const email = `testuser_${Date.now()}@example.com`;
        console.log(`Registering user: ${email}`);
        await axios.post(`${API_URL}/auth/register`, {
            name: 'Test Verification',
            email: email,
            password: 'password123',
            role: 'lawyer'
        });

        // 1. Auth (Login to get token)
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: email,
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Login successful. Token obtained.');

        const config = { headers: { Authorization: `Bearer ${token}` } };

        // 2. Legal Research (Public)
        console.log('Testing Legal Research API...');
        const actsRes = await axios.get(`${API_URL}/research/acts`);
        console.log('Bare Acts:', actsRes.data.length);

        // 3. Elections
        console.log('Testing Election API...');
        const electionsRes = await axios.get(`${API_URL}/elections`, config);
        console.log('Elections:', electionsRes.data.length);

        // 4. Rooms
        console.log('Testing Room API...');
        const roomsRes = await axios.get(`${API_URL}/rooms`, config);
        console.log('Rooms:', roomsRes.data.length);

        console.log('ALL TESTS PASSED');
    } catch (error) {
        console.error('Verification Failed:', error.message);
        if (error.response) {
            console.error('Response:', error.response.data);
        }
    }
};

runVerification();

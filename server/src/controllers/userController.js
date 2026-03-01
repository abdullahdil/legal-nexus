const User = require('../models/User');

const getLawyers = async (req, res) => {
    try {
        // Exclude the current user from the list
        const query = { role: 'lawyer' };
        if (req.user && req.user.id) {
            query._id = { $ne: req.user.id };
        }

        const lawyers = await User.find(query)
            .select('id name email specialization city experience rating casesWon image isVerified');
        res.json(lawyers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const searchLawyers = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).json({ message: 'Query parameter is required' });
        }

        const lawyers = await User.find({
            role: 'lawyer',
            name: { $regex: query, $options: 'i' }
        }).select('id name email specialization image isVerified').limit(10);

        res.json(lawyers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getLawyers,
    searchLawyers,
};

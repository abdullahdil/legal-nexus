const Case = require('../models/Case');
const mongoose = require('mongoose');

exports.getLawyerAnalytics = async (req, res) => {
    try {
        const lawyerId = req.user.id;

        const lawyerObjectId = new mongoose.Types.ObjectId(lawyerId);

        const totalCases = await Case.countDocuments({ userId: lawyerObjectId });
        const wonCases = await Case.countDocuments({ userId: lawyerObjectId, status: 'Won' });
        const lostCases = await Case.countDocuments({ userId: lawyerObjectId, status: 'Lost' });
        const inProgressCases = await Case.countDocuments({ userId: lawyerObjectId, status: { $in: ['Active', 'Pending'] } });

        const casesByStatus = await Case.aggregate([
            { $match: { userId: lawyerObjectId } },
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        const analyticsData = {
            totalCases,
            wonCases,
            lostCases,
            inProgressCases,
            casesByStatus
        };

        res.status(200).json(analyticsData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const Case = require('../models/Case');
const mongoose = require('mongoose');

exports.getAnalytics = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log('Analytics Debug - UserID:', userId);

        const testCount = await Case.countDocuments({ userId });
        console.log('Analytics Debug - Total Cases matched:', testCount);

        // 1. Cases by Status
        // Convert status to Title Case for better UI? Backend stores 'pending', 'active' usually lower or mixed.
        // We will aggregate and then format.
        const statusAgg = await Case.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);

        const statusColors = {
            'Active': '#16a34a', // Green
            'Pending': '#eab308', // Yellow
            'Won': '#2563eb', // Blue
            'Lost': '#dc2626', // Red
            'Completed': '#8b5cf6', // Purple
            'default': '#94a3b8' // Slate
        };

        const casesByStatus = statusAgg.map(s => {
            // Ensure s._id is treated as a string and handle capitalization
            let rawName = s._id || 'Unknown';
            // Capitalize first letter
            const name = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();

            // Map 'Won'/'Lost'/'Active' correctly to colors
            // If the name from DB is 'Won', it matches key 'Won'. 
            // If DB has 'won', we normalized it to 'Won'.
            const colorKey = Object.keys(statusColors).find(key => key.toLowerCase() === name.toLowerCase()) || 'default';

            return {
                name: name,
                value: s.count,
                color: statusColors[colorKey]
            };
        });

        // 2. Cases by Type
        const typeAgg = await Case.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            { $group: { _id: "$type", count: { $sum: 1 } } }
        ]);
        const casesByType = typeAgg.map(t => ({
            name: t._id || 'Unspecified',
            value: t.count
        }));


        // 3. Submissions over time (Mocked logic for real timestamps would be complex for grouping by month in mongo directly for this demo, 
        // but let's try a simple version or keep it simple). 
        // We can group by month of createdAt
        const submissionsAgg = await Case.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const submissionsData = submissionsAgg.map(s => ({
            month: months[s._id],
            cases: s.count
        }));


        // 4. Win Rate by Type (Dynamic)
        const winRateAgg = await Case.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            {
                $group: {
                    _id: { type: "$type", status: "$status" },
                    count: { $sum: 1 }
                }
            },
            {
                $group: {
                    _id: "$_id.type",
                    statuses: {
                        $push: {
                            status: "$_id.status",
                            count: "$count"
                        }
                    }
                }
            }
        ]);

        const winRateData = winRateAgg.map(typeGroup => {
            const type = typeGroup._id || 'Unspecified';
            // Normalize status checks to case-insensitive
            const won = typeGroup.statuses.find(s => s.status && s.status.match(/^won$/i))?.count || 0;
            const lost = typeGroup.statuses.find(s => s.status && s.status.match(/^lost$/i))?.count || 0;
            const closed = won + lost;
            const rate = closed > 0 ? parseFloat(((won / closed) * 100).toFixed(1)) : 0;

            return { type, rate };
        });


        // Key Metrics
        const totalCases = await Case.countDocuments({ userId });
        const wonCases = await Case.countDocuments({ userId, status: { $regex: /^(won|completed)$/i } });
        const activeCases = await Case.countDocuments({ userId, status: { $regex: /^(active|pending)$/i } });
        const lostCases = await Case.countDocuments({ userId, status: { $regex: /^lost$/i } });

        // Calculate Win Rate
        // Defining closed cases as Won + Lost. 'Completed' might be ambiguous, assuming it means finished but outcome unspecified or just a state. 
        // For win rate specifically, we usually care about Won vs Lost.
        const closedCases = wonCases + lostCases;
        const overallWinRate = closedCases > 0 ? ((wonCases / closedCases) * 100).toFixed(1) : 0;


        res.json({
            casesByStatus,
            casesByType,
            submissionsData,
            winRateData,
            metrics: {
                totalCases,
                wonCases,
                inProgressCases: activeCases,
                lostCases,
                activeCases,
                winRate: overallWinRate
            }
        });

    } catch (error) {
        console.error('Analytics Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

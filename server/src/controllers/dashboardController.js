const Case = require('../models/Case');
const User = require('../models/User');

exports.getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const userRole = req.user.role;

        // Common metrics
        let stats = {};
        let recentActivity = [];
        let pendingTasks = []; // For clerks

        if (userRole === 'lawyer') {
            const totalCases = await Case.countDocuments({ userId });
            const activeCases = await Case.countDocuments({ userId, status: 'Active' });
            const wonCases = await Case.countDocuments({ userId, status: 'Won' });
            const pendingCases = await Case.countDocuments({ userId, status: 'Pending' });

            // Calculate win rate
            const closedCases = wonCases + await Case.countDocuments({ userId, status: 'Lost' });
            const winRate = closedCases > 0 ? ((wonCases / closedCases) * 100).toFixed(1) : 0;

            stats = [
                { label: 'Total Cases', value: totalCases.toString(), icon: 'Briefcase', color: 'text-blue-600', bg: 'bg-blue-100' },
                { label: 'Cases Won', value: wonCases.toString(), subtext: `${winRate}% Win Rate`, icon: 'Gavel', color: 'text-green-600', bg: 'bg-green-100' },
                { label: 'Active Cases', value: activeCases.toString(), icon: 'Clock', color: 'text-orange-600', bg: 'bg-orange-100' },
                { label: 'Pending Cases', value: pendingCases.toString(), icon: 'TrendingUp', color: 'text-purple-600', bg: 'bg-purple-100' },
            ];

            // Recent Activity (simulated from recent cases)
            const recentCases = await Case.find({ userId }).sort({ updatedAt: -1 }).limit(3);
            recentActivity = recentCases.map(c => ({
                id: c._id,
                title: `Case Updated: ${c.title}`,
                desc: `Status is now ${c.status}`,
                time: new Date(c.updatedAt).toLocaleDateString(),
                type: 'update'
            }));

        } else if (userRole === 'litigant') {
            // Logic for descendant/client if we tracked that linkage. 
            // For now, simple implementation assuming litigants might own cases directly or we search by client name (simplified)
            // In a real app we'd link via ID. Assuming 'clientDetails' stores name or we use User ID if field exists.
            // Current Case model has userId as ref 'User' (which is the lawyer usually). 
            // If litigant creates case, userId is them.

            const totalCases = await Case.countDocuments({ userId });
            const activeCases = await Case.countDocuments({ userId, status: 'Active' });

            stats = [
                { label: 'Total Cases', value: totalCases.toString(), icon: 'Briefcase', color: 'text-blue-600', bg: 'bg-blue-100' },
                { label: 'Active Cases', value: activeCases.toString(), icon: 'Clock', color: 'text-orange-600', bg: 'bg-orange-100' },
            ];
            const recentCases = await Case.find({ userId }).sort({ updatedAt: -1 }).limit(3);
            recentActivity = recentCases.map(c => ({
                id: c._id,
                title: `Case Update: ${c.title}`,
                desc: `Current status: ${c.status}`,
                time: new Date(c.updatedAt).toLocaleDateString(),
                type: 'update'
            }));

        } else if (userRole === 'clerk') {
            // Clerks might see specific tasks. Simulating for now.
            stats = [
                { label: 'Tasks Pending', value: '5', icon: 'CheckSquare', color: 'text-red-600', bg: 'bg-red-100' },
                { label: 'Cases Managed', value: '42', icon: 'Briefcase', color: 'text-blue-600', bg: 'bg-blue-100' },
            ];
            pendingTasks = [
                { id: 1, title: 'Upload Order Sheet', case: 'State vs. Ali', due: 'Today, 5:00 PM', status: 'Pending' },
                { id: 2, title: 'Scan Evidence Docs', case: 'Fatima vs. State', due: 'Tomorrow, 10:00 AM', status: 'Pending' },
            ];
        }

        res.json({ stats, recentActivity, pendingTasks });

    } catch (error) {
        console.error('Dashboard Stats Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const Subscription = require('../models/Subscription');
const Transaction = require('../models/Transaction');

const subscribe = async (req, res) => {
    try {
        const { package: pkg, method, amount } = req.body;
        const userId = req.user.id;

        // Simulate Payment Processing
        const transaction = await Transaction.create({
            userId,
            amount: parseFloat(amount),
            method,
            status: 'completed',
            referenceId: `TXN-${Date.now()}`,
        });

        // Create/Update Subscription
        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 1); // 1 Month Default

        const subscription = await Subscription.create({
            userId,
            package: pkg,
            startDate,
            endDate,
            isActive: true,
        });

        res.status(201).json({ subscription, transaction });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    subscribe,
};

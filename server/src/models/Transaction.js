const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: Number,
    currency: { type: String, default: 'PKR' },
    method: String,
    status: { type: String, default: 'pending' }, // pending, completed, failed
    referenceId: String
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);

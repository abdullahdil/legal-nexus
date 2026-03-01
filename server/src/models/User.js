const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'litigant', enum: ['lawyer', 'litigant', 'clerk', 'admin'] },
    specialization: String,
    city: String,
    experience: String,
    rating: { type: Number, default: 0 },
    casesWon: { type: Number, default: 0 },
    image: String,
    isVerified: { type: Boolean, default: false },
    barLicenseNumber: { type: String, unique: true, sparse: true },
    associatedLawyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

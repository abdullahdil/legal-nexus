const mongoose = require('mongoose');

const roomMemberSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    joinedAt: { type: Date, default: Date.now }
});

const roomSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true }, // public, private, bar_association
    barAssociation: String,
    members: [roomMemberSchema] // Embed members for simplicity
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);

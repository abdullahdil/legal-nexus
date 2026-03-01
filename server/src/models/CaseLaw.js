const mongoose = require('mongoose');

const caseLawSchema = new mongoose.Schema({
    title: String,
    citation: String,
    judgeName: String,
    court: String,
    date: Date,
    keywords: [String],
    summary: String,
    content: String,
    fileUrl: String
}, { timestamps: true });

module.exports = mongoose.model('CaseLaw', caseLawSchema);

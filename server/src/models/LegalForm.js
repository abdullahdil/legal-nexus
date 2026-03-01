const mongoose = require('mongoose');

const legalFormSchema = new mongoose.Schema({
    title: String,
    category: String,
    fileUrl: String
}, { timestamps: true });

module.exports = mongoose.model('LegalForm', legalFormSchema);

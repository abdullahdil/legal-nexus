const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
    name: String,
    position: String,
    affiliation: String, // e.g. 'Independent Group', 'Professional Group'
    manifesto: String
});

const electionSchema = new mongoose.Schema({
    title: String,
    description: String,
    type: String, // e.g., 'Provincial', 'Bar Association'
    council: String, // e.g. 'Punjab Bar Council'
    region: String,
    startDate: Date,
    endDate: Date,
    isActive: { type: Boolean, default: true },
    candidates: [candidateSchema] // Embedded candidates
}, { timestamps: true });

module.exports = mongoose.model('Election', electionSchema);

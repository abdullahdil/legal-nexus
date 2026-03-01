const mongoose = require('mongoose');

const bareActSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    fileUrl: String,
    isMajorAct: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('BareAct', bareActSchema);

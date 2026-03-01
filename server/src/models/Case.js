const mongoose = require('mongoose');

const caseDocumentSchema = new mongoose.Schema({
    title: String,
    fileUrl: String,
    type: String, // petition, evidence, order
    uploadedAt: { type: Date, default: Date.now }
});

const caseProceedingSchema = new mongoose.Schema({
    hearingDate: Date,
    orderText: String,
    judgeName: String,
    nextDate: Date,
    createdAt: { type: Date, default: Date.now }
});

const caseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    caseNumber: String,
    type: { type: String, default: 'General' }, // e.g. Criminal, Civil, Corporate
    court: String,
    status: { type: String, default: 'pending' },
    description: String,
    clientDetails: String, // stored as JSON string
    opponentDetails: String, // stored as JSON string
    nextHearingDate: Date,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    documents: [caseDocumentSchema], // Embedded subdocuments
    proceedings: [caseProceedingSchema] // Embedded subdocuments
}, { timestamps: true });

module.exports = mongoose.model('Case', caseSchema);

const Case = require('../models/Case');

const getAllCases = async (req, res) => {
    try {
        let query = { userId: req.user.id };

        // If user is a clerk, fetch cases of the associated lawyer
        if (req.user.role === 'clerk' && req.user.associatedLawyerId) {
            query = { userId: req.user.associatedLawyerId };
        }

        const cases = await Case.find(query)
            .sort({ updatedAt: -1 });
        res.json(cases);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createCase = async (req, res) => {
    try {
        console.log('Create Case Body:', req.body);
        console.log('Create Case User:', req.user);
        const { title, caseNumber, court, description, status, clientDetails, opponentDetails, nextHearingDate } = req.body;

        const newCase = await Case.create({
            title,
            caseNumber,
            court,
            description,
            status: status || 'pending',
            clientDetails,
            opponentDetails,
            nextHearingDate: nextHearingDate ? new Date(nextHearingDate) : null,
            userId: req.user.id,
        });

        res.status(201).json(newCase);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getCaseById = async (req, res) => {
    try {
        const { id } = req.params;
        const caseItem = await Case.findById(id);

        if (!caseItem) {
            return res.status(404).json({ message: 'Case not found' });
        }

        res.json(caseItem);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const uploadDocument = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, type } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const fileUrl = `/uploads/${file.filename}`;

        const caseItem = await Case.findById(id);
        if (!caseItem) {
            return res.status(404).json({ message: 'Case not found' });
        }

        const newDoc = {
            title: title || file.originalname,
            type: type || 'document',
            fileUrl,
        };

        caseItem.documents.push(newDoc);
        await caseItem.save();

        // Return the added document (last in array)
        res.status(201).json(caseItem.documents[caseItem.documents.length - 1]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateCaseStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const caseItem = await Case.findById(id);
        if (!caseItem) {
            return res.status(404).json({ message: 'Case not found' });
        }

        // Verify ownership
        if (caseItem.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        caseItem.status = status;
        await caseItem.save();

        res.json(caseItem);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllCases,
    createCase,
    getCaseById,
    uploadDocument,
    updateCaseStatus,
};

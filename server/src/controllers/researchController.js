const BareAct = require('../models/BareAct');
const CaseLaw = require('../models/CaseLaw');

// Bare Acts
const getBareActs = async (req, res) => {
    try {
        const { search, category } = req.query;
        const query = {};
        if (search) query.title = { $regex: search, $options: 'i' };
        if (category) query.category = category;

        const acts = await BareAct.find(query);
        res.json(acts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createBareAct = async (req, res) => {
    try {
        console.log('createBareAct hit');
        console.log('Body:', req.body);
        console.log('File:', req.file);

        const { title, description, category, isMajorAct } = req.body;
        let fileUrl = '';

        if (req.file) {
            fileUrl = `/uploads/${req.file.filename}`;
        }

        const act = await BareAct.create({
            title,
            description,
            category,
            fileUrl,
            isMajorAct: isMajorAct === 'true' || isMajorAct === true
        });
        res.status(201).json(act);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Case Laws
const getCaseLaws = async (req, res) => {
    try {
        const { search, citation, court } = req.query;
        const query = {};

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { keywords: { $regex: search, $options: 'i' } },
                { summary: { $regex: search, $options: 'i' } },
            ];
        }
        if (citation) query.citation = { $regex: citation, $options: 'i' };
        if (court) query.court = court;

        const laws = await CaseLaw.find(query);
        res.json(laws);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createCaseLaw = async (req, res) => {
    try {
        const { title, citation, judgeName, court, date, keywords, summary, content } = req.body;
        const law = await CaseLaw.create({
            title,
            citation,
            judgeName,
            court,
            date: date ? new Date(date) : undefined,
            keywords,
            summary,
            content
        });
        res.status(201).json(law);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getBareActs,
    createBareAct,
    getCaseLaws,
    createCaseLaw,
};

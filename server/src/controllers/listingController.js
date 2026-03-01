const Listing = require('../models/Listing');

const getAllListings = async (req, res) => {
    try {
        console.log('Fetching all listings...');
        const listings = await Listing.find()
            .populate('seller', 'name email')
            .sort({ createdAt: -1 });
        console.log(`Found ${listings.length} listings`);
        res.json(listings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createListing = async (req, res) => {
    try {
        const { title, description, price, category, condition, location } = req.body;

        let imagePath = '/placeholder.svg';
        if (req.file) {
            imagePath = `/uploads/${req.file.filename}`;
        }

        const listing = await Listing.create({
            title,
            description,
            price: parseFloat(price),
            category,
            condition,
            location,
            images: imagePath,
            seller: req.user.id,
        });

        res.status(201).json(listing);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getListingById = async (req, res) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id).populate('seller', 'name email');

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        res.json(listing);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllListings,
    createListing,
    getListingById,
};

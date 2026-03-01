// Dummy controller to prevent crash since original was overwritten
// and backend routes require it

const Room = require('../models/Room');

const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find({});
        res.json(rooms);
    } catch (error) {
        console.error('Get rooms error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createRoom = async (req, res) => {
    try {
        const { name, type } = req.body;
        const room = await Room.create({
            name,
            type,
            members: []
        });
        res.status(201).json(room);
    } catch (error) {
        console.error('Create room error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getRooms, createRoom };

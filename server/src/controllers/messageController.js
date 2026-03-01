const Message = require('../models/Message');

const getMessages = async (req, res) => {
    try {
        const { roomId } = req.params;

        const messages = await Message.find({ roomId })
            .populate('sender', 'name email image')
            .sort({ createdAt: 1 });

        res.json(messages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const sendMessage = async (req, res) => {
    try {
        const { content, roomId } = req.body;

        let message = await Message.create({
            content,
            roomId,
            sender: req.user.id,
        });

        message = await message.populate('sender', 'name email image');

        res.status(201).json(message);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getMessages,
    sendMessage,
};

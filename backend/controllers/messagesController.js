const Message = require('../models/Message');
const User = require('../models/User');

// Build conversation ID (sorted pair to ensure consistency)
const getConvId = (id1, id2) => [id1, id2].sort().join('_');

// @route  GET /api/messages/conversations
exports.getConversations = async (req, res) => {
  const userId = req.user._id.toString();

  // Get all unique conversation partners
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }]
  })
    .sort('-createdAt')
    .populate('sender', 'name avatar role')
    .populate('receiver', 'name avatar role');

  // Build unique conversations with last message
  const convMap = {};
  messages.forEach(msg => {
    const partnerId = msg.sender._id.toString() === userId
      ? msg.receiver._id.toString()
      : msg.sender._id.toString();

    if (!convMap[partnerId]) {
      const partner = msg.sender._id.toString() === userId ? msg.receiver : msg.sender;
      convMap[partnerId] = { partner, lastMessage: msg, unread: 0 };
    }
    if (!msg.read && msg.receiver._id.toString() === userId) {
      convMap[partnerId].unread++;
    }
  });

  res.json({ success: true, conversations: Object.values(convMap) });
};

// @route  GET /api/messages/:userId
exports.getMessages = async (req, res) => {
  const convId = getConvId(req.user._id.toString(), req.params.userId);

  const messages = await Message.find({ conversationId: convId })
    .populate('sender', 'name avatar')
    .sort('createdAt');

  // Mark messages as read
  await Message.updateMany(
    { conversationId: convId, receiver: req.user._id, read: false },
    { read: true }
  );

  res.json({ success: true, messages });
};

// @route  POST /api/messages
exports.sendMessage = async (req, res) => {
  const { receiverId, content } = req.body;

  const receiver = await User.findById(receiverId);
  if (!receiver) return res.status(404).json({ success: false, message: 'Receiver not found' });

  const message = await Message.create({
    sender: req.user._id,
    receiver: receiverId,
    content,
    conversationId: getConvId(req.user._id.toString(), receiverId)
  });

  await message.populate('sender', 'name avatar');
  res.status(201).json({ success: true, message });
};

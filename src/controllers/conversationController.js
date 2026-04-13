const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// @desc    Get all conversations for a user
// @route   GET /api/conversations
// @access  Private
const getConversations = async (req, res) => {
  const conversations = await Conversation.find({ user: req.user._id })
    .sort({ updatedAt: -1 });
  res.json(conversations);
};

// @desc    Get single conversation with messages
// @route   GET /api/conversations/:id
// @access  Private
const getConversationById = async (req, res) => {
  const conversation = await Conversation.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!conversation) {
    res.status(404);
    throw new Error('Conversation not found');
  }

  const messages = await Message.find({ conversation: conversation._id })
    .sort({ createdAt: 1 });

  res.json({ conversation, messages });
};

// @desc    Delete conversation
// @route   DELETE /api/conversations/:id
// @access  Private
const deleteConversation = async (req, res) => {
  const conversation = await Conversation.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!conversation) {
    res.status(404);
    throw new Error('Conversation not found');
  }

  await Message.deleteMany({ conversation: conversation._id });
  await conversation.deleteOne();
  res.json({ message: 'Conversation deleted' });
};

// @desc    Update conversation title
// @route   PUT /api/conversations/:id
// @access  Private
const updateConversationTitle = async (req, res) => {
  const { title } = req.body;
  const conversation = await Conversation.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!conversation) {
    res.status(404);
    throw new Error('Conversation not found');
  }

  conversation.title = title;
  await conversation.save();
  res.json(conversation);
};

module.exports = {
  getConversations,
  getConversationById,
  deleteConversation,
  updateConversationTitle,
};
const express = require('express');
const {
  getConversations,
  getConversationById,
  deleteConversation,
  updateConversationTitle,
} = require('../controllers/conversationController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getConversations);

router.route('/:id')
  .get(protect, getConversationById)
  .delete(protect, deleteConversation)
  .put(protect, updateConversationTitle);

module.exports = router;
const express = require('express');
const { sendMessage, streamMessage } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/send', protect, sendMessage);
router.post('/stream', protect, streamMessage);

module.exports = router;
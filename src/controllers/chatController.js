const groq = require('../config/groq');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// @desc    Send message to AI (using Groq - Free & Fast)
const sendMessage = async (req, res) => {
  const { message, conversationId } = req.body;

  let conversation;

  if (conversationId) {
    conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      res.status(404);
      throw new Error('Conversation not found');
    }
  } else {
    conversation = await Conversation.create({
      user: req.user._id,
      title: message.substring(0, 30),
    });
  }

  // Save user message
  const userMessage = await Message.create({
    conversation: conversation._id,
    role: 'user',
    content: message,
  });

  // Get previous messages for context
  const previousMessages = await Message.find({ conversation: conversation._id })
    .sort({ createdAt: 1 })
    .limit(20);

  const messages = previousMessages.map(msg => ({
    role: msg.role,
    content: msg.content
  }));

  try {
    // Call Groq API (free & fast!)
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000,
    });

    const aiResponse = completion.choices[0].message.content;

    // Save AI message
    const assistantMessage = await Message.create({
      conversation: conversation._id,
      role: 'assistant',
      content: aiResponse,
    });

    conversation.updatedAt = Date.now();
    await conversation.save();

    res.json({
      conversationId: conversation._id,
      userMessage,
      assistantMessage,
    });
  } catch (error) {
    console.error('Groq API Error:', error);
    
    // Fallback to mock response if API fails
    const fallbackResponse = "I'm having trouble connecting right now. Please try again in a moment.";
    
    const assistantMessage = await Message.create({
      conversation: conversation._id,
      role: 'assistant',
      content: fallbackResponse,
    });
    
    res.json({
      conversationId: conversation._id,
      userMessage,
      assistantMessage,
    });
  }
};

// @desc    Stream message from AI
const streamMessage = async (req, res) => {
  const { message, conversationId } = req.body;

  let conversation;

  if (conversationId) {
    conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      res.status(404);
      throw new Error('Conversation not found');
    }
  } else {
    conversation = await Conversation.create({
      user: req.user._id,
      title: message.substring(0, 30),
    });
  }

  // Save user message
  await Message.create({
    conversation: conversation._id,
    role: 'user',
    content: message,
  });

  // Get previous messages
  const previousMessages = await Message.find({ conversation: conversation._id })
    .sort({ createdAt: 1 })
    .limit(20);

  const messages = previousMessages.map(msg => ({
    role: msg.role,
    content: msg.content
  }));

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000,
      stream: true,
    });

    let fullResponse = '';

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      fullResponse += content;
      res.write(`data: ${JSON.stringify({ content })}\n\n`);
    }

    // Save AI message
    await Message.create({
      conversation: conversation._id,
      role: 'assistant',
      content: fullResponse,
    });

    conversation.updatedAt = Date.now();
    await conversation.save();

    res.write(`data: ${JSON.stringify({ done: true, conversationId: conversation._id })}\n\n`);
    res.end();
  } catch (error) {
    console.error('Groq Stream Error:', error);
    res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
    res.end();
  }
};

module.exports = { sendMessage, streamMessage };
const OpenAI = require('openai');

// Using Groq API (free, fast, OpenAI-compatible)
const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

module.exports = openai;
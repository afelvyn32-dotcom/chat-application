const { Configuration, OpenAIApi } = require('openai');

const openai = new OpenAIApi(
  new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
  })
);

const generateResponse = async (messages) => {
  try {
    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    throw new Error('Failed to generate response: ' + error.message);
  }
};

module.exports = { generateResponse };

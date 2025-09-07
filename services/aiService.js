const axios = require('axios');

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

async function callOpenAI(messages) {
  const response = await axios.post(OPENAI_API_URL, {
    model: 'gpt-3.5-turbo',
    messages,
    max_tokens: 800
  }, {
    headers: {
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    }
  });
  return response.data.choices[0].message.content;
}

exports.generateOutline = async (topic) => {
  const prompt = `Write a structured academic research paper outline for the topic: "${topic}". Include: Abstract, Introduction, Literature Review, Methodology, Conclusion.`;
  return await callOpenAI([{ role: 'user', content: prompt }]);
};

exports.generateSection = async (section, context) => {
  const prompt = `Expand the section "${section}" with 2-3 academic paragraphs. Context: ${context}. Use citations.`;
  return await callOpenAI([{ role: 'user', content: prompt }]);
};

exports.generateReferences = async (topic) => {
  // Mock data for now
  return [
    { title: 'AI in Research', author: 'Smith et al.', year: 2022, format: 'APA' },
    { title: 'Machine Learning Advances', author: 'Doe et al.', year: 2021, format: 'MLA' }
  ];
};

exports.polishText = async (text) => {
  const prompt = `Polish the following academic text for grammar, tone, and clarity. Text: ${text}`;
  return await callOpenAI([{ role: 'user', content: prompt }]);
};

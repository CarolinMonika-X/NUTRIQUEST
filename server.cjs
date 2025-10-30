const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const question = req.body.question;
  const apiKey = process.env.OPENAI_API_KEY;

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: "user", content: question }],
        max_tokens: 150
      },
      { headers: { Authorization: `Bearer ${apiKey}` } }
    );
    res.json({ answer: response.data.choices[0].message.content });
  } catch (err) {
    res.json({ answer: "Sorry, couldn't answer that." });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`AI Proxy running on port ${PORT}`));

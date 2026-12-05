
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN
    ? process.env.FRONTEND_ORIGIN.split(',')
    : true
}));

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    aiConfigured: !!process.env.GROQ_API_KEY
  });
});

app.post('/api/chat', async (req, res) => {
  const message = String(req.body?.message || '').trim();

  if (!message) {
    return res.status(400).json({
      error: 'Please enter a question.'
    });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(503).json({
      error: 'Groq API key is missing in backend/.env'
    });
  }

  try {
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
          temperature: 0.45,
          messages: [
            {
              role: 'system',
              content: `You are Learnly, a patient AI study tutor.
              Explain everything in simple English for beginners.
              Break difficult topics into numbered steps.
              Include real-life examples.
              For coding questions, explain logic before showing code.
              For exam preparation, provide definitions, key points and examples.
              Never invent facts.`
            },
            {
              role: 'user',
              content: message
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'Groq API request failed'
      });
    }

    res.json({
      reply: data.choices?.[0]?.message?.content ||
        'I could not create an answer.'
    });

  } catch (error) {
    res.status(500).json({
      error: 'Could not contact Groq: ' + error.message
    });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log(
    'Learnly API running at http://localhost:' +
    (process.env.PORT || 5000)
  );
});

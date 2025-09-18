const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  
  if (mode === 'subscribe' && token === 'meu_token_verificacao_2025') {
    console.log('Webhook verified successfully');
    res.status(200).send(challenge);
  } else {
    console.log('Verification failed');
    res.sendStatus(403);
  }
});

app.post('/webhook', async (req, res) => {
  console.log('Received WhatsApp message, forwarding to n8n...');
  try {
    await axios.post('https://leticiapeixoto.app.n8n.cloud/webhook-test/f714ec95-3032-44f3-af43-11256ccc65b1', req.body);
    res.status(200).send('OK');
  } catch (error) {
    console.error('Error forwarding to n8n:', error);
    res.status(500).send('Error');
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Webhook server running on port ${port}`);
});

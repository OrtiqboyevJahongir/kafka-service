const express = require('express');
const axios = require('axios');
const { sendToKafka } = require('./kafka');

const app = express();
app.use(express.json());

app.post('/kafka/send/users', async (req, res) => {
  const users = req.body.users;
  const results = [];
  for (const user of users) {
    try {
      const payload = {
        status: user.status,
        pinfl: String(user.pinfl),            
        effective_date: user.effective_date  
      };
      await sendToKafka(payload);
      results.push({
        pinfl: user.pinfl,
        status: 'SENT'
      });

    } catch (error) {
      results.push({
        pinfl: user.pinfl,
        status: 'FAILED',
        error: error.message
      });
    }
  }

  const failed = results.filter(r => r.status === 'FAILED');

  if (failed.length > 0) {
    return res.status(207).json({
      message: `Successfully: ${results.length - failed.length}, Error: ${failed.length}`,
      results
    });
  }

  return res.json({
    message: `Successfully sent ${results.length}`,
    results
  });
});
app.get('/kafka/', (req, res) => {
  res.json({ message: 'Kafka server is running!' });
});
app.listen(3000, () =>
  console.log('Server running on port 3000')
);

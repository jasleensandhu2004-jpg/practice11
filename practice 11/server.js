const express = require('express');
const app = express();

const greeting = process.env.GREETING || 'Hello from your deployed app!';

app.get('/', (req, res) => {
  res.send('Application is live and running!');
});

app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

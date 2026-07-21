const express = require('express');
const app = express();

// Your routes/logic go here (for example):
app.get('/', (req, res) => {
  res.send('Application is live and running!');
});

// THIS GOES AT THE VERY BOTTOM:
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
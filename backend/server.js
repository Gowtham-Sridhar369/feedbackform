const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Customer Feedback API is running');
});

// Use the modular routes
app.use('/api/feedback', require('./routes/feedbackRoutes'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

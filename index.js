const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Blackbox Agent 3.4.36 is running!',
    version: '3.4.36',
    status: 'active'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
app.listen(port, () => {
  console.log(`Blackbox Agent 3.4.36 listening on port ${port}`);
});

module.exports = app;
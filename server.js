const express = require('express');
const path = require('path');
const passwordRouter = require('./routes/password');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom middleware (logger)
app.use(logger);

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/password', passwordRouter);

// Basic root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Password Generator app listening on http://localhost:${PORT}`);
});

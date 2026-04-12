const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static frontend
app.use(express.static(path.join(__dirname, '../public')));

// ✅ routes (ALL BEFORE listen)
app.use('/api/messages', require('./routes/messages'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));

// ✅ image folder
app.use('/uploads', express.static('server/uploads'));

// server start (ALWAYS LAST)
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/iitpl_db';

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected to iitpl_db'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api', contactRoutes);

app.get('/', (req, res) => res.json({ message: 'IITPL API running 🚀' }));

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
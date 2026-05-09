const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/parcel-delivery';
const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    const db = client.db();
    app.locals.db = db;
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
}

connectDB();

// Routes
const authRoutes = require('./routes/authRoutes');
const parcelRoutes = require('./routes/parcelRoutes');
app.use('/api/auth', authRoutes);
app.use('/api/parcels', parcelRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Parcel Delivery API is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
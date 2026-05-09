const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createParcel,
  getParcelQuote,
  acceptParcelQuote,
  getUserParcels
} = require('../controllers/parcelController');

const router = express.Router();

// All parcel routes require authentication
router.use(authMiddleware);

// Create a new parcel
router.post('/', createParcel);

// Get a parcel quote by ID
router.get('/:parcelId', getParcelQuote);

// Accept a parcel quote
router.patch('/:parcelId/accept', acceptParcelQuote);

// Get all parcels for current user
router.get('/', getUserParcels);

module.exports = router;

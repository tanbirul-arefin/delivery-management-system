const ParcelModel = require('../models/Parcel');
const { calculatePrice, getPriceBreakdown } = require('../utils/pricing');
const { ObjectId } = require('mongodb');

const createParcel = async (req, res) => {
  try {
    const {
      senderName,
      senderPhone,
      senderAddress,
      recipientName,
      recipientPhone,
      recipientAddress,
      weight,
      length,
      width,
      height,
      distance,
      isFragile,
      description
    } = req.body;

    // Validate required fields
    if (!senderName || !senderPhone || !senderAddress || !recipientName || !recipientPhone || !recipientAddress) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Calculate price
    const parcelData = {
      weight: weight || 1,
      distance: distance || 10,
      isFragile: isFragile || false,
      length: length || 10,
      width: width || 10,
      height: height || 10
    };

    const totalPrice = calculatePrice(parcelData);
    const priceBreakdown = getPriceBreakdown(parcelData);

    const parcelObj = new ParcelModel(req.app.locals.db);
    const newParcel = await parcelObj.createParcel({
      userId: new ObjectId(req.userId),
      senderName,
      senderPhone,
      senderAddress,
      recipientName,
      recipientPhone,
      recipientAddress,
      weight,
      length,
      width,
      height,
      distance,
      isFragile,
      description,
      quotedPrice: totalPrice,
      priceBreakdown: priceBreakdown,
      status: 'pending_quote'
    });

    res.status(201).json({
      message: 'Parcel created successfully',
      parcel: newParcel,
      priceBreakdown: priceBreakdown
    });
  } catch (error) {
    console.error('Error creating parcel:', error);
    res.status(500).json({ message: 'Error creating parcel', error: error.message });
  }
};

const getParcelQuote = async (req, res) => {
  try {
    const { parcelId } = req.params;

    const parcelObj = new ParcelModel(req.app.locals.db);
    const parcel = await parcelObj.getParcelById(parcelId);

    if (!parcel) {
      return res.status(404).json({ message: 'Parcel not found' });
    }

    // Verify ownership
    if (parcel.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.status(200).json({
      parcel: parcel,
      priceBreakdown: parcel.priceBreakdown
    });
  } catch (error) {
    console.error('Error fetching parcel quote:', error);
    res.status(500).json({ message: 'Error fetching parcel quote', error: error.message });
  }
};

const acceptParcelQuote = async (req, res) => {
  try {
    const { parcelId } = req.params;

    const parcelObj = new ParcelModel(req.app.locals.db);
    const parcel = await parcelObj.getParcelById(parcelId);

    if (!parcel) {
      return res.status(404).json({ message: 'Parcel not found' });
    }

    // Verify ownership
    if (parcel.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await parcelObj.acceptQuote(parcelId);

    res.status(200).json({
      message: 'Parcel quote accepted successfully',
      parcel: { ...parcel, status: 'accepted' }
    });
  } catch (error) {
    console.error('Error accepting parcel quote:', error);
    res.status(500).json({ message: 'Error accepting parcel quote', error: error.message });
  }
};

const getUserParcels = async (req, res) => {
  try {
    const parcelObj = new ParcelModel(req.app.locals.db);
    const parcels = await parcelObj.getParcelsByUserId(req.userId);

    res.status(200).json({
      parcels: parcels
    });
  } catch (error) {
    console.error('Error fetching user parcels:', error);
    res.status(500).json({ message: 'Error fetching user parcels', error: error.message });
  }
};

module.exports = {
  createParcel,
  getParcelQuote,
  acceptParcelQuote,
  getUserParcels
};

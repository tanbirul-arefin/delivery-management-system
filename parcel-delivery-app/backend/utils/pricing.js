/**
 * Pricing Strategy for Parcel Delivery (BDT)
 * 
 * Base Price: ৳5
 * Weight: ৳0.50 per kg
 * Distance: ৳0.01 per km
 * Fragile Surcharge: +20%
 * Large Parcel Surcharge (volume > 100L): +15%
 */

const calculatePrice = (parcelData) => {
  const {
    weight = 1, // kg
    distance = 10, // km
    isFragile = false,
    length = 10, // cm
    width = 10, // cm
    height = 10 // cm
  } = parcelData;

  // Base price
  let price = 5;

  // Weight pricing: ৳0.50 per kg
  price += weight * 0.5;

  // Distance pricing: ৳0.01 per km
  price += distance * 0.01;

  // Calculate volume in liters (cm³ to liters: divide by 1000)
  const volumeLiters = (length * width * height) / 1000;

  // Large parcel surcharge: +15% for volume > 100L
  if (volumeLiters > 100) {
    price *= 1.15;
  }

  // Fragile surcharge: +20%
  if (isFragile) {
    price *= 1.2;
  }

  // Round to 2 decimal places
  return Math.round(price * 100) / 100;
};

const getPriceBreakdown = (parcelData) => {
  const {
    weight = 1,
    distance = 10,
    isFragile = false,
    length = 10,
    width = 10,
    height = 10
  } = parcelData;

  const volumeLiters = (length * width * height) / 1000;
  const basePrice = 5;
  const weightCharge = weight * 0.5;
  const distanceCharge = distance * 0.01;

  let subtotal = basePrice + weightCharge + distanceCharge;

  const breakdown = {
    basePrice,
    weightCharge: Math.round(weightCharge * 100) / 100,
    distanceCharge: Math.round(distanceCharge * 100) / 100,
    subtotal: Math.round(subtotal * 100) / 100,
    fragileCharge: 0,
    largeParcelCharge: 0,
    totalPrice: 0
  };

  // Apply surcharges
  if (volumeLiters > 100) {
    breakdown.largeParcelCharge = Math.round(subtotal * 0.15 * 100) / 100;
    subtotal += breakdown.largeParcelCharge;
  }

  if (isFragile) {
    breakdown.fragileCharge = Math.round(subtotal * 0.2 * 100) / 100;
    subtotal += breakdown.fragileCharge;
  }

  breakdown.totalPrice = Math.round(subtotal * 100) / 100;

  return breakdown;
};

module.exports = {
  calculatePrice,
  getPriceBreakdown
};

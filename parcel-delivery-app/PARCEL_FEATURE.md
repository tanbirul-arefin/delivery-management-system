# Parcel Delivery Feature - Implementation Guide

## Overview
This document describes the new Parcel Delivery feature implementation in the DeliverHub application. The feature allows authenticated customers to create parcels, receive instant quotes, and accept delivery orders.

## Features Implemented

### 1. **Authentication-Based Access**
- Parcel creation is protected by authentication middleware
- Unauthenticated users are redirected to the login page
- Only logged-in users can create and view their parcels

### 2. **Parcel Creation Form**
- **Location**: `/create-parcel`
- **Components**: `CreateParcel.jsx` page
- **Form Fields**:
  - Sender Information (name, phone, address - pre-filled if available)
  - Recipient Information (name, phone, address)
  - Parcel Dimensions (length, width, height in cm)
  - Weight (in kg)
  - Distance (in km)
  - Fragile Item Checkbox
  - Optional Description

### 3. **Pricing Strategy**
The pricing model is designed to be transparent and fair:

#### Base Components:
- **Base Price**: ৳5.00
- **Weight Charge**: ৳0.50 per kg
- **Distance Charge**: ৳0.01 per km

#### Surcharges:
- **Large Parcel Surcharge** (+15%): Applied when volume > 100 liters
  - Volume calculated as: (length Ã— width Ã— height) / 1000
- **Fragile Item Surcharge** (+20%): Applied when parcel is marked as fragile

#### Price Formula:
```
Base Price = ৳5
Weight Cost = Weight (kg) Ã— ৳0.50
Distance Cost = Distance (km) Ã— ৳0.01
Subtotal = Base + Weight Cost + Distance Cost

If volume > 100L:
  Large Surcharge = Subtotal Ã— 0.15
Else:
  Large Surcharge = ৳0

If Fragile:
  Fragile Surcharge = (Subtotal + Large Surcharge) Ã— 0.20
Else:
  Fragile Surcharge = ৳0

Total = Subtotal + Large Surcharge + Fragile Surcharge
```

### 4. **Quote Display**
- **Location**: `/parcel-quote/:parcelId`
- **Components**: `ParcelQuote.jsx` page
- **Displays**:
  - Parcel summary with weight, dimensions, and distance
  - Delivery address and recipient information
  - Detailed price breakdown showing all charges
  - Pricing strategy explanation
  - Option to accept or create another parcel

### 5. **Quote Acceptance**
- Users can accept the quote which confirms their order
- Accepted parcels are stored with status "accepted"
- Unique Parcel ID is generated for tracking

## Backend Implementation

### Models
**File**: `backend/models/Parcel.js`
- MongoDB collection management
- Methods:
  - `createParcel()`: Create a new parcel
  - `getParcelById()`: Retrieve specific parcel
  - `getParcelsByUserId()`: Get all parcels for a user
  - `updateParcel()`: Update parcel status
  - `acceptQuote()`: Accept a quote

### Controllers
**File**: `backend/controllers/parcelController.js`
- `createParcel()`: Handle parcel creation and pricing
- `getParcelQuote()`: Retrieve parcel quote with ownership verification
- `acceptParcelQuote()`: Accept a quote
- `getUserParcels()`: Get all parcels for authenticated user

### Routes
**File**: `backend/routes/parcelRoutes.js`
```
POST   /api/parcels              - Create new parcel
GET    /api/parcels              - Get all user parcels
GET    /api/parcels/:parcelId    - Get parcel quote
PATCH  /api/parcels/:parcelId/accept - Accept quote
```

### Utilities
**File**: `backend/utils/pricing.js`
- `calculatePrice()`: Calculate total price for a parcel
- `getPriceBreakdown()`: Generate detailed price breakdown

### Middleware
**File**: `backend/middleware/authMiddleware.js`
- JWT token verification
- User authentication for protected routes

## Frontend Implementation

### Pages

#### CreateParcel Component
**File**: `frontend/src/pages/CreateParcel.jsx`
- Pre-fills sender information from logged-in user
- Validates all required fields
- Redirects to login if not authenticated
- Sends parcel data to backend
- Redirects to quote page on success

#### ParcelQuote Component
**File**: `frontend/src/pages/ParcelQuote.jsx`
- Displays quote details
- Shows price breakdown
- Allows accepting quote or creating another parcel
- Displays success message after acceptance
- Shows parcel ID and total price

### Routes Integration
**File**: `frontend/src/App.jsx`
- Added `/create-parcel` route (protected)
- Added `/parcel-quote/:parcelId` route (protected)
- Both routes use `ProtectedRoute` component for authentication

### Navigation Updates
**File**: `frontend/src/components/Navbar.jsx`
- Added "Create Parcel" button for authenticated users
- Button appears in both desktop and mobile navigation
- Links to `/create-parcel` page

## API Endpoints

### Create Parcel
```
POST /api/parcels
Headers: Authorization: Bearer {token}
Body: {
  senderName: string,
  senderPhone: string,
  senderAddress: string,
  recipientName: string,
  recipientPhone: string,
  recipientAddress: string,
  weight: number (kg),
  length: number (cm),
  width: number (cm),
  height: number (cm),
  distance: number (km),
  isFragile: boolean,
  description: string (optional)
}
Response: {
  message: string,
  parcel: Parcel object,
  priceBreakdown: {
    basePrice: number,
    weightCharge: number,
    distanceCharge: number,
    largeParcelCharge: number,
    fragileCharge: number,
    totalPrice: number
  }
}
```

### Get Parcel Quote
```
GET /api/parcels/:parcelId
Headers: Authorization: Bearer {token}
Response: {
  parcel: Parcel object,
  priceBreakdown: object
}
```

### Accept Quote
```
PATCH /api/parcels/:parcelId/accept
Headers: Authorization: Bearer {token}
Response: {
  message: string,
  parcel: Parcel object (with status: "accepted")
}
```

## Database Schema

### Parcels Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  senderName: String,
  senderPhone: String,
  senderAddress: String,
  recipientName: String,
  recipientPhone: String,
  recipientAddress: String,
  weight: Number,
  length: Number,
  width: Number,
  height: Number,
  distance: Number,
  isFragile: Boolean,
  description: String,
  quotedPrice: Number,
  priceBreakdown: {
    basePrice: Number,
    weightCharge: Number,
    distanceCharge: Number,
    largeParcelCharge: Number,
    fragileCharge: Number,
    totalPrice: Number
  },
  status: String, // "pending_quote", "accepted", "in_transit", "delivered"
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

1. **Authentication Required**: All parcel routes require valid JWT token
2. **Ownership Verification**: Users can only access their own parcels
3. **Input Validation**: All required fields are validated
4. **Error Handling**: Comprehensive error messages for debugging

## Usage Workflow

### For Users:
1. Login to the application
2. Click "Create Parcel" in navigation
3. Fill in sender and recipient details
4. Enter parcel dimensions, weight, and distance
5. Mark as fragile if applicable
6. Review the instant quote with price breakdown
7. Accept the quote to confirm the order
8. Receive parcel ID for tracking

### For Future Features:
- Add payment processing
- Real-time tracking
- Email notifications
- Admin dashboard for orders
- Delivery status updates
- Advanced pricing rules (per region, time-based, etc.)

## Testing

To test the feature:

1. **Register a new account**
2. **Create a parcel** with test data
3. **Verify pricing** calculations match the formula
4. **Accept quote** and verify order confirmation
5. **Check database** to confirm parcel was saved correctly

## Troubleshooting

### Common Issues

**Issue**: "No token provided" error
- **Solution**: Ensure user is logged in before accessing parcel creation

**Issue**: Parcel not found after creation
- **Solution**: Check MongoDB connection and verify parcel was saved

**Issue**: Price calculation seems incorrect
- **Solution**: Review pricing formula in `backend/utils/pricing.js`

**Issue**: "Unauthorized" when accessing parcel
- **Solution**: Verify parcel belongs to current user in database

## Future Enhancements

1. **Real-time Tracking**: Track parcel location in real-time
2. **Payment Integration**: Add Stripe/PayPal for payments
3. **SMS Notifications**: Notify users of delivery status
4. **Bulk Parcel Creation**: Create multiple parcels at once
5. **Dynamic Pricing**: Adjust prices based on demand, time, route
6. **Delivery Options**: Express, standard, economy shipping
7. **Insurance**: Optional parcel insurance
8. **Multiple Pickup Points**: Allow different pickup/delivery locations





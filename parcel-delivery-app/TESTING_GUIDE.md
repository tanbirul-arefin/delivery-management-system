# Parcel Feature - Quick Start Guide

## ðŸš€ How to Test the Feature

### Prerequisites
- Node.js and npm installed
- MongoDB running
- Backend server running on port 5000
- Frontend running on port 5173 (Vite default)

### Step-by-Step Testing

#### 1. **Start the Application**
```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

#### 2. **Create an Account**
- Navigate to http://localhost:5173
- Click "Register"
- Fill in name, email, and password
- Submit the form

#### 3. **Login**
- Click "Login"
- Enter your email and password
- You'll be redirected to the home page

#### 4. **Create Your First Parcel**
- Click "Create Parcel" button in the navbar
- Fill in the form:
  - **Sender Name**: Your name (pre-filled)
  - **Sender Phone**: Your phone number (pre-filled or enter one)
  - **Sender Address**: Your address (pre-filled or enter one)
  - **Recipient Name**: Example: John Doe
  - **Recipient Phone**: Example: +1-555-0100
  - **Recipient Address**: Example: 123 Main St, New York, NY 10001
  - **Weight**: 2.5 (kg)
  - **Dimensions**: 20 Ã— 15 Ã— 10 (cm)
  - **Distance**: 50 (km)
  - **Fragile**: Leave unchecked
  - **Description**: Example electronics package

#### 5. **Review the Quote**
You should see:
- **Base Price**: ৳5.00
- **Weight Charge**: ৳1.25 (2.5 kg Ã— ৳0.50)
- **Distance Charge**: ৳0.50 (50 km Ã— ৳0.01)
- **Large Parcel Charge**: ৳0.00 (volume = 3000 cmÂ³ = 3L, no surcharge)
- **Fragile Charge**: ৳0.00
- **Total Price**: ৳6.75

#### 6. **Test Fragile Item Surcharge**
Create another parcel with:
- Weight: 1 kg
- Distance: 10 km
- Check "Fragile Item" âœ“

Expected calculation:
- Base: ৳5.00
- Weight: ৳0.50
- Distance: ৳0.10
- Subtotal: ৳5.60
- Fragile (+20%): +৳1.12
- **Total: ৳6.72**

#### 7. **Test Large Parcel Surcharge**
Create another parcel with:
- Dimensions: 100 Ã— 100 Ã— 100 (cm) â†’ 1,000 liters
- Weight: 1 kg
- Distance: 10 km

Expected calculation:
- Base: ৳5.00
- Weight: ৳0.50
- Distance: ৳0.10
- Subtotal: ৳5.60
- Large Parcel (+15%): +৳0.84
- **Total: ৳6.44**

#### 8. **Accept the Quote**
- Click "Accept & Proceed" button
- You'll see a success message with your Parcel ID
- Click "View My Orders" to see your parcels

#### 9. **Test Authentication Protection**
- Logout
- Try to access http://localhost:5173/create-parcel
- You should be redirected to the login page

### Expected Behavior Checklist
- [ ] Unauthenticated users cannot access parcel creation
- [ ] Form pre-fills sender information
- [ ] Pricing calculation is accurate
- [ ] Fragile item adds 20% surcharge
- [ ] Large parcels (>100L) add 15% surcharge
- [ ] Quote is displayed with breakdown
- [ ] Accept button stores the parcel in database
- [ ] Success message shows after acceptance
- [ ] Parcel ID is generated
- [ ] Users can create multiple parcels
- [ ] Each user only sees their own parcels

### Testing Edge Cases

#### 1. **Zero Weight**
- Not allowed by validation (min: 0.1 kg)

#### 2. **Very Large Distance**
- Example: 1000 km distance
- Distance charge: 1000 Ã— ৳0.01 = ৳10.00

#### 3. **Very Heavy Parcel**
- Example: 100 kg
- Weight charge: 100 Ã— ৳0.50 = ৳50.00
- Plus other charges

#### 4. **Maximum Dimensions**
- Example: 500 Ã— 500 Ã— 500 cm (volume = 125,000L)
- Triggers large parcel surcharge of 15%

### Sample Parcels to Test

**Parcel 1: Standard**
- Weight: 2 kg
- Dimensions: 30 Ã— 20 Ã— 15 cm (9L)
- Distance: 100 km
- Fragile: No
- Expected: ৳5 + ৳1 + ৳1 = **৳7.00**

**Parcel 2: Heavy + Fragile**
- Weight: 10 kg
- Dimensions: 50 Ã— 40 Ã— 30 cm (60L)
- Distance: 50 km
- Fragile: Yes
- Expected: ৳5 + ৳5 + ৳0.50 + (৳10.50 Ã— 0.20) = **৳12.60**

**Parcel 3: Large Volume**
- Weight: 5 kg
- Dimensions: 150 Ã— 150 Ã— 150 cm (3375L)
- Distance: 200 km
- Fragile: Yes
- Expected: ৳5 + ৳2.50 + ৳2 + (৳9.50 Ã— 0.15) + ((৳9.50 + ৳1.425) Ã— 0.20) = **৳14.27**

### Database Verification

To verify data was saved correctly:

```bash
# Connect to MongoDB
mongosh

# Use the database
use parcel-delivery

# Check parcels collection
db.parcels.find().pretty()

# Check specific user's parcels
db.parcels.find({ userId: ObjectId("...") }).pretty()

# Verify parcel structure
db.parcels.findOne()
```

### Common Test Issues & Solutions

**Issue**: "Cannot POST /api/parcels"
- **Solution**: Ensure backend is running and routes are imported in server.js

**Issue**: "401 Unauthorized"
- **Solution**: Token may have expired, try logging in again

**Issue**: Price calculation doesn't match expected
- **Solution**: Check the pricing formula in `backend/utils/pricing.js`

**Issue**: Form doesn't submit
- **Solution**: Check browser console for validation errors

**Issue**: Parcel not showing after acceptance
- **Solution**: Check MongoDB connection and permissions

## ðŸŽ¯ Performance Notes

- Form submission should complete in <1 second
- Database queries should be fast with proper indexing
- No page reloads required
- Smooth transitions between pages

## ðŸ” Security Testing

1. **Test unauthorized access**:
   - Remove token from localStorage
   - Try accessing `/create-parcel`
   - Should redirect to login

2. **Test ownership verification**:
   - Create parcel with User A
   - Get parcel ID
   - Login with User B
   - Try accessing that parcel
   - Should receive "Unauthorized" error

3. **Test invalid tokens**:
   - Edit token in localStorage
   - Try creating parcel
   - Should receive "Invalid token" error

## ðŸ“Š Next Steps After Testing

1. Add payment processing (Stripe/PayPal)
2. Implement email notifications
3. Add real-time tracking
4. Create admin dashboard
5. Add delivery status updates
6. Optimize database indexes
7. Add rate limiting
8. Implement caching

---

**Questions৳** Check PARCEL_FEATURE.md for detailed documentation!





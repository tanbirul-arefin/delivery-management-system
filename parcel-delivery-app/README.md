# Parcel Delivery Web App - Frontend

Modern parcel delivery platform built with React, Vite, Tailwind CSS, and DaisyUI.

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Project Structure

```
src/
â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ common/         # Reusable components (Navbar, Footer, etc.)
â”‚   â”œâ”€â”€ home/           # Home page components
â”‚   â”œâ”€â”€ booking/        # Booking flow components
â”‚   â””â”€â”€ dashboard/      # Dashboard components
â”œâ”€â”€ pages/              # Full page components
â”œâ”€â”€ hooks/              # Custom React hooks
â”œâ”€â”€ context/            # Context API setup
â”œâ”€â”€ styles/             # Global styles
â”œâ”€â”€ App.jsx             # Main app component
â””â”€â”€ main.jsx            # Entry point
```

## Tech Stack

- **React 18** - UI library
- **Vite** - Fast build tool
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **DaisyUI** - Tailwind component library
- **React Icons** - Icon library

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features

### âœ… Implemented
- [x] **User Authentication** - Register, login, logout with JWT
- [x] **Parcel Creation** - Create parcels with full details
- [x] **Smart Pricing** - Automatic price calculation based on weight, distance, and dimensions
- [x] **Quote Management** - View detailed price breakdown and accept quotes
- [x] **Protected Routes** - Authentication required for parcel operations
- [x] **User Account** - View user profile and parcels
- [x] **Responsive Design** - Mobile-friendly interface

### ðŸ”„ In Development
- [ ] Real-time tracking
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Notifications
- [ ] Ratings & reviews
- [ ] Multiple delivery options

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=DeliverHub
VITE_APP_VERSION=1.0.0
```

## Parcel Feature Documentation

### Getting Started with Parcels

1. **Create an Account** - Register at `/register`
2. **Login** - Access your account at `/login`
3. **Create Parcel** - Click "Create Parcel" in navbar or navigate to `/create-parcel`
4. **Review Quote** - Get instant quote based on weight, distance, and dimensions
5. **Accept Order** - Confirm your parcel order and receive tracking ID

### Pricing Strategy

The pricing model is transparent and fair:

- **Base Price**: ৳5.00
- **Weight**: ৳0.50 per kg
- **Distance**: ৳0.01 per km
- **Large Parcel Surcharge**: +15% (for parcels > 100 liters)
- **Fragile Item Surcharge**: +20%

**Example**: 2kg parcel, 50km distance
```
Base: ৳5.00
Weight (2kg Ã— ৳0.50): ৳1.00
Distance (50km Ã— ৳0.01): ৳0.50
Total: ৳6.50
```

### API Endpoints

#### Create Parcel
```
POST /api/parcels
Authorization: Bearer {token}
```

#### Get Parcel Quote
```
GET /api/parcels/:parcelId
Authorization: Bearer {token}
```

#### Accept Quote
```
PATCH /api/parcels/:parcelId/accept
Authorization: Bearer {token}
```

For full documentation, see:
- **[PARCEL_FEATURE.md](./PARCEL_FEATURE.md)** - Complete feature documentation
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Testing and usage guide
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Technical summary

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License

## Support

For support, email support@parcelhub.com or visit our website.

---

**Current Status**: Project initialized with basic home page showing "Hello Delivery Parcel"  
**Next Steps**: Set up authentication and booking system





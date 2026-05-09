import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ParcelQuote = () => {
  const { parcelId } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const currencySymbol = '৳';
  const [parcel, setParcels] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [accepting, setAccepting] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const fetchParcelQuote = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/parcels/${parcelId}`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch parcel quote');
        }

        setParcels(data.parcel);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token && parcelId) {
      fetchParcelQuote();
    }
  }, [parcelId, token]);

  const handleAcceptQuote = async () => {
    setAccepting(true);
    setError('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/parcels/${parcelId}/accept`,
        {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to accept quote');
      }

      setAccepted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setAccepting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quote...</p>
        </div>
      </div>
    );
  }

  if (error && !accepted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center p-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
          <button
            onClick={() => navigate('/create-parcel')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Create Another Parcel
          </button>
        </div>
      </div>
    );
  }

  if (!parcel) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">Parcel not found</p>
      </div>
    );
  }

  const breakdown = parcel.priceBreakdown;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {accepted ? (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">✓</div>
              <h1 className="text-3xl font-bold text-green-600 mb-2">Quote Accepted!</h1>
              <p className="text-gray-600 mb-6">Your parcel order has been confirmed</p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <h2 className="text-lg font-semibold mb-2">Parcel ID</h2>
                <p className="text-2xl font-bold text-blue-600">{parcel._id}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="text-left">
                  <h3 className="font-semibold text-gray-700 mb-2">Pickup Address</h3>
                  <p className="text-gray-600">{parcel.senderAddress}</p>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-700 mb-2">Delivery Address</h3>
                  <p className="text-gray-600">{parcel.recipientAddress}</p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                <h2 className="text-lg font-semibold mb-2">Total Price</h2>
                <p className="text-4xl font-bold text-green-600">{currencySymbol}{breakdown.totalPrice}</p>
              </div>

              <button
                onClick={() => navigate('/account')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                View My Orders
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold mb-2">Your Parcel Quote</h1>
            <p className="text-gray-600 mb-6">Review the estimated cost for your parcel delivery</p>

            {/* Parcel Summary */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Parcel Summary</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="text-lg font-semibold">{parcel.weight} kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Dimensions</p>
                  <p className="text-lg font-semibold">{parcel.length}×{parcel.width}×{parcel.height} cm</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Distance</p>
                  <p className="text-lg font-semibold">{parcel.distance} km</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Volume</p>
                  <p className="text-lg font-semibold">
                    {Math.round((parcel.length * parcel.width * parcel.height) / 1000)} L
                  </p>
                </div>
                {parcel.isFragile && (
                  <div>
                    <p className="text-sm text-gray-600">Handling</p>
                    <p className="text-lg font-semibold text-orange-600">Fragile</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recipient Info */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Delivery To</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Recipient Name</p>
                  <p className="font-semibold">{parcel.recipientName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold">{parcel.recipientPhone}</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm text-gray-600">Address</p>
                <p className="font-semibold">{parcel.recipientAddress}</p>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Price Breakdown</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Price</span>
                  <span className="font-semibold">{currencySymbol}{breakdown.basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Weight Charge ({parcel.weight} kg × {currencySymbol}0.50/kg)</span>
                  <span className="font-semibold">{currencySymbol}{breakdown.weightCharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance Charge ({parcel.distance} km × {currencySymbol}0.01/km)</span>
                  <span className="font-semibold">{currencySymbol}{breakdown.distanceCharge.toFixed(2)}</span>
                </div>

                {breakdown.largeParcelCharge > 0 && (
                  <div className="flex justify-between border-t pt-2 mt-2">
                    <span className="text-gray-600">Large Parcel Surcharge (+15%)</span>
                    <span className="font-semibold text-orange-600">+{currencySymbol}{breakdown.largeParcelCharge.toFixed(2)}</span>
                  </div>
                )}

                {breakdown.fragileCharge > 0 && (
                  <div className="flex justify-between border-t pt-2 mt-2">
                    <span className="text-gray-600">Fragile Item Surcharge (+20%)</span>
                    <span className="font-semibold text-red-600">+{currencySymbol}{breakdown.fragileCharge.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between border-t pt-3 mt-3">
                  <span className="text-lg font-semibold">Total Price</span>
                  <span className="text-2xl font-bold text-green-600">{currencySymbol}{breakdown.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Pricing Info */}
            <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">📋 Our Pricing Strategy</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Base delivery fee: ৳5</li>
                <li>• Weight-based: ৳0.50 per kg</li>
                <li>• Distance-based: ৳0.01 per km</li>
                <li>• Large parcels (>100L): +15% surcharge</li>
                <li>• Fragile items: +20% surcharge</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/create-parcel')}
                className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Create Another
              </button>
              <button
                onClick={handleAcceptQuote}
                disabled={accepting}
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 font-semibold"
              >
                {accepting ? 'Accepting...' : 'Accept & Proceed'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ParcelQuote;

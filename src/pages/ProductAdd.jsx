import React, { useState } from 'react';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios';

const busProducts = [
  {
    id: 1,
    operator: 'Everest Express',
    from: 'Kathmandu',
    to: 'Pokhara',
    departureTime: '08:00 AM',
    arrivalTime: '02:00 PM',
    seatsAvailable: 12,
    price: 1200,
    image: '/pictures/bus1.png',
    amenities: ['AC', 'WiFi', 'USB Charging', 'Reclining Seats'],
    duration: '6-7 hours',
    busType: 'AC Deluxe'
  },
  {
    id: 2,
    operator: 'Green Line Express',
    from: 'Kathmandu',
    to: 'Chitwan',
    departureTime: '07:30 AM',
    arrivalTime: '12:30 PM',
    seatsAvailable: 8,
    price: 800,
    image: '/pictures/bus2.png',
    amenities: ['AC', 'WiFi', 'Snacks'],
    duration: '5 hours',
    busType: 'AC Standard'
  },
  {
    id: 3,
    operator: 'Lumbini Express',
    from: 'Pokhara',
    to: 'Lumbini',
    departureTime: '06:00 AM',
    arrivalTime: '03:00 PM',
    seatsAvailable: 15,
    price: 1500,
    image: '/pictures/bus3.jpg',
    amenities: ['AC', 'WiFi', 'USB Charging', 'Reclining Seats', 'Meal Included'],
    duration: '8-9 hours',
    busType: 'AC Premium'
  },
  {
    id: 4,
    operator: 'Mountain View',
    from: 'Kathmandu',
    to: 'Dharan',
    departureTime: '09:00 AM',
    arrivalTime: '04:00 PM',
    seatsAvailable: 6,
    price: 1100,
    image: '/pictures/bus1.png',
    amenities: ['AC', 'WiFi', 'USB Charging'],
    duration: '7 hours',
    busType: 'AC Deluxe'
  }
];

const BusProductPage = () => {
  const [selectedBus, setSelectedBus] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleBookNow = (bus) => {
    setSelectedBus(bus);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = async () => {
    try {
      const token = localStorage.getItem("token");
      
      if (!token) {
        toast.error("Please log in to book tickets");
        return;
      }

      const totalPrice = selectedBus.price * quantity;
      const today = new Date().toISOString().split('T')[0];

      const bookingData = {
        busName: selectedBus.operator,
        busOperator: selectedBus.operator,
        from: selectedBus.from,
        to: selectedBus.to,
        departureTime: selectedBus.departureTime,
        arrivalTime: selectedBus.arrivalTime,
        date: today,
        seats: quantity,
        selectedSeats: selectedSeats,
        totalPrice: totalPrice
      };

      const response = await axios.post("http://localhost:5005/api/use/createBooking", bookingData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.data.success) {
        toast.success(`Booking confirmed!\n\nBus: 
          ${selectedBus.operator}\nRoute: ${selectedBus.from} to ${selectedBus.to}\nSeats: ${quantity}\nTotal: NPR $
          {totalPrice}\n\nThank you for choosing our service!`);
        setShowBookingModal(false);
        setSelectedBus(null);
        setQuantity(1);
        setSelectedSeats([]);
      } else {
        toast.error("Failed to create booking. Please try again.");
      }
    } catch (error) {
      console.error("Error creating booking:", error);
      if (error.response?.status === 401) {
        toast.error("Please log in again to book tickets");
      } else {
        toast.error("Error creating booking. Please try again.");
      }
    }
  };

  const handleSeatSelection = (seatNumber) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatNumber));
    } else if (selectedSeats.length < quantity) {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const generateSeats = (totalSeats) => {
    const seats = [];
    for (let i = 1; i <= totalSeats; i++) {
      seats.push(i);
    }
    return seats;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <ToastContainer />
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Available Bus Routes</h1>
          <p className="text-gray-600 text-lg">Choose your preferred route and book your journey</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {busProducts.map((bus) => (
            <div key={bus.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                <img 
                  src={bus.image} 
                  alt={`${bus.operator} bus`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {bus.seatsAvailable} seats left
                </div>
                <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {bus.busType}
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{bus.operator}</h3>
                  <span className="text-2xl font-bold text-green-600">NPR {bus.price}</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <span className="font-semibold w-16">From:</span>
                    <span>{bus.from}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-semibold w-16">To:</span>
                    <span>{bus.to}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-semibold w-16">Time:</span>
                    <span>{bus.departureTime} - {bus.arrivalTime}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-semibold w-16">Duration:</span>
                    <span>{bus.duration}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Amenities:</p>
                  <div className="flex flex-wrap gap-1">
                    {bus.amenities.map((amenity, index) => (
                      <span 
                        key={index}
                        className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleBookNow(bus)}
                  disabled={bus.seatsAvailable === 0}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                    bus.seatsAvailable === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
                  }`}
                >
                  {bus.seatsAvailable === 0 ? 'Sold Out' : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {showBookingModal && selectedBus && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Book Your Journey</h2>
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center mb-4">
                    <img src={selectedBus.image} alt="Bus" className="w-16 h-16 object-cover rounded-lg mr-4" />
                    <div>
                      <h3 className="text-xl font-bold">{selectedBus.operator}</h3>
                      <p className="text-gray-600">{selectedBus.from} → {selectedBus.to}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Departure:</span> {selectedBus.departureTime}
                    </div>
                    <div>
                      <span className="font-semibold">Arrival:</span> {selectedBus.arrivalTime}
                    </div>
                    <div>
                      <span className="font-semibold">Duration:</span> {selectedBus.duration}
                    </div>
                    <div>
                      <span className="font-semibold">Price:</span> NPR {selectedBus.price}
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Tickets
                  </label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(selectedBus.seatsAvailable, quantity + 1))}
                      className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                    >
                      +
                    </button>
                    <span className="text-gray-600">(Max: {selectedBus.seatsAvailable})</span>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Seats ({quantity} seats)
                  </label>
                  <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
                    {generateSeats(selectedBus.seatsAvailable).map((seat) => (
                      <button
                        key={seat}
                        onClick={() => handleSeatSelection(seat)}
                        className={`p-2 rounded text-sm font-semibold transition-colors ${
                          selectedSeats.includes(seat)
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {seat}
                      </button>
                    ))}
                  </div>
                  {selectedSeats.length > 0 && (
                    <p className="text-sm text-gray-600 mt-2">
                      Selected seats: {selectedSeats.join(', ')}
                    </p>
                  )}
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total Price:</span>
                    <span className="text-2xl font-bold text-green-600">
                      NPR {selectedBus.price * quantity}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmBooking}
                    className="flex-1 py-3 px-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusProductPage;

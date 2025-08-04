 import React, { useState } from 'react';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const availableBuses = [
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

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    
    setTimeout(() => {
      setSearchResults(availableBuses);
      setIsSearching(false);
      
      toast.success(`Found ${availableBuses.length} available buses for your journey!`);
    }, 1000);
  };

  const handleBookNow = (bus) => {
    toast.info("Redirecting to booking page...");
  };

  const popularRoutes = [
    { from: 'Kathmandu', to: 'Pokhara', price: 'NPR 1200' },
    { from: 'Kathmandu', to: 'Chitwan', price: 'NPR 800' },
    { from: 'Pokhara', to: 'Lumbini', price: 'NPR 1500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <ToastContainer />
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Book Your Bus Journey</h1>
          <p className="text-xl mb-8">Fast, reliable, and comfortable bus booking across Nepal</p>
          
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto bg-white rounded-lg p-6 shadow-xl border-2 border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <input
                type="text"
                placeholder="From"
                value={searchData.from}
                onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2
                 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-800 placeholder-gray-500 shadow-sm"
                required
              />
              <input
                type="text"
                placeholder="To"
                value={searchData.to}
                onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
                 focus:border-blue-500 bg-white text-gray-800 placeholder-gray-500 shadow-sm"
                required
              />
              <input
                type="date"
                value={searchData.date}
                onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
                 focus:border-blue-500 bg-white text-gray-800 shadow-sm"
                required
              />
              <input
                type="number"
                placeholder="Passengers"
                min="1"
                max="10"
                value={searchData.passengers}
                onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value) || 1})}
                className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
                 focus:border-blue-500 bg-white text-gray-800 placeholder-gray-500 shadow-sm"
                required
              />
              <button
                type="submit"
                disabled={isSearching}
                className="bg-blue-600 text-white p-3 rounded-lg font-semibold
                 hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSearching ? 'Searching...' : 'Search Buses'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {searchResults.length > 0 && (
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Available Buses for Your Journey ({searchResults.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((bus) => (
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
        </div>
      )}

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Popular Routes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularRoutes.map((route, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{route.from} → {route.to}</h3>
              <p className="text-blue-600 font-semibold">{route.price}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚌</div>
              <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
              <p className="text-gray-600">Book your tickets in just a few clicks</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-2">Safe Travel</h3>
              <p className="text-gray-600">Verified buses and professional drivers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="text-gray-600">Competitive rates and no hidden fees</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

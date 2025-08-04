import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const [buses, setBuses] = useState([]);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      
      if (!token) {
        toast.error("No authentication token found. Please log in again.");
        logout();
        navigate("/login");
        return;
      }

      const [bookingRes, busRes] = await Promise.all([
        axios.get("http://localhost:5005/api/use/user/bookings", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:5005/api/use/user/buses", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setBookings(bookingRes.data.bookings || []);
      setBuses(busRes.data.buses || []);
    } catch (error) {
      console.error("Error fetching user dashboard data", error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error("Session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        toast.error("Error loading dashboard data. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <ToastContainer />
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">
        Welcome to Your Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* My Bookings */}
        <div className="bg-white p-5 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">My Bookings</h2>
          {bookings.length === 0 ? (
            <p className="text-gray-500">You have no bookings yet.</p>
          ) : (
            <ul className="space-y-3 max-h-64 overflow-y-auto">
              {bookings.map((booking, index) => (
                <li key={index} className="border p-3 rounded bg-gray-50">
                  <p><strong>Bus:</strong> {booking.busName}</p>
                  <p><strong>Route:</strong> {booking.from} → {booking.to}</p>
                  <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
                  <p><strong>Seats:</strong> {booking.seats}</p>
                  <p><strong>Total Price:</strong> NPR {booking.totalPrice}</p>
                  <p><strong>Status:</strong> <span className={`px-2 py-1 rounded text-xs ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{booking.status}</span></p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Available Buses */}
        <div className="bg-white p-5 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Buses</h2>
          {buses.length === 0 ? (
            <p className="text-gray-500">No buses available right now.</p>
          ) : (
            <ul className="space-y-3 max-h-64 overflow-y-auto">
              {buses.map((bus, index) => (
                <li key={index} className="border p-2 rounded">
                  <p><strong>Name:</strong> {bus.name}</p>
                  <p><strong>Route:</strong> {bus.route}</p>
                  <p><strong>Seats:</strong> {bus.totalSeats}</p>
                  {/* You can add a "Book" button here */}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;

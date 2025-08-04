import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [buses, setBuses] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const token = localStorage.getItem("token");
      
      if (!token) {
        toast.error("No authentication token found. Please log in again.");
        logout();
        navigate("/login");
        return;
      }

      console.log("Fetching admin data...");
      
      // Use the real endpoints directly without auth headers for now
      const [usersRes, bookingsRes, busesRes, messagesRes] = await Promise.all([
        axios.get("http://localhost:5005/api/use/getallUsers"),
        axios.get("http://localhost:5005/api/use/admin/bookings"),
        axios.get("http://localhost:5005/api/use/admin/buses"),
        axios.get("http://localhost:5005/api/use/admin/messages"),
      ]);

      console.log("Users response:", usersRes.data);
      console.log("Bookings response:", bookingsRes.data);
      console.log("Buses response:", busesRes.data);
      console.log("Messages response:", messagesRes.data);

      setUsers(usersRes.data.users || []);
      setBookings(bookingsRes.data.bookings || []);
      setBuses(busesRes.data.buses || []);
      setMessages(messagesRes.data.messages || []);
    } catch (err) {
      console.error("Error fetching admin data:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      
      if (err.response?.status === 401 || err.response?.status === 403) {
        toast.error("Unauthorized or session expired. Please log in again.");
        logout();
        navigate("/login");
      } else {
        toast.error("Error loading admin data. Please try again.");
        // Set empty arrays to prevent undefined errors
        setUsers([]);
        setBookings([]);
        setBuses([]);
        setMessages([]);
      }
    }
  };

  const handleReply = async () => {
    if (!replyText.trim()) {
      toast.error("Please enter a reply message");
      return;
    }

    setIsReplying(true);
    try {
      const token = localStorage.getItem("token");
      console.log("Sending reply for message:", selectedMessage.id);
      console.log("Reply text:", replyText);
      
      const response = await axios.post(
        `http://localhost:5005/api/use/admin/messages/${selectedMessage.id}/reply`,
        { reply: replyText }
      );

      console.log("Reply response:", response.data);

      if (response.data.success) {
        toast.success("Reply sent successfully!");
        setShowReplyModal(false);
        setReplyText('');
        setSelectedMessage(null);
        // Refresh messages to show updated status
        fetchAllData();
      } else {
        toast.error("Failed to send reply. Please try again.");
      }
    } catch (error) {
      console.error("Error sending reply:", error);
      console.error("Error response:", error.response?.data);
      console.error("Error status:", error.response?.status);
      
      if (error.response?.status === 401) {
        toast.error("Please log in again to send replies");
      } else if (error.response?.status === 404) {
        toast.error("Message not found. Please refresh and try again.");
      } else {
        toast.error("Error sending reply. Please try again.");
      }
    } finally {
      setIsReplying(false);
    }
  };

  const markAsRead = async (messageId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `http://localhost:5005/api/use/admin/messages/${messageId}/read`,
        {}
      );

      if (response.data.success) {
        toast.success("Message marked as read");
        fetchAllData();
      }
    } catch (error) {
      console.error("Error marking message as read:", error);
      toast.error("Failed to mark message as read");
    }
  };

  const openReplyModal = (message) => {
    setSelectedMessage(message);
    setShowReplyModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <ToastContainer />
      <h1 className="text-3xl font-bold text-blue-800 mb-6 text-center">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Users */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Registered Users</h2>
          <ul className="max-h-60 overflow-y-auto">
            {users.map((user, index) => (
              <li key={index} className="border-b py-1">
                {user.username} ({user.email})
              </li>
            ))}
          </ul>
        </div>

        {/* Bookings */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Recent Bookings</h2>
          <ul className="max-h-60 overflow-y-auto">
            {bookings.map((booking, index) => (
              <li key={index} className="border-b py-2">
                <div className="text-sm">
                  <strong>{booking.userName}</strong> booked {booking.busName}
                </div>
                <div className="text-xs text-gray-600">
                  Date: {booking.date} | Seats: {booking.seats} | Price: NPR {booking.totalPrice}
                </div>
                <div className="text-xs text-gray-500">
                  Status: <span className={`px-1 py-0.5 rounded text-xs ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                    booking.status === 'cancelled' ? 'bg-red-100 text-red-800' : 
                    'bg-yellow-100 text-yellow-800'
                  }`}>{booking.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Buses */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Bus Listings</h2>
          <ul className="max-h-60 overflow-y-auto">
            {buses.map((bus, index) => (
              <li key={index} className="border-b py-1">
                {bus.name} ({bus.route}) - Seats: {bus.totalSeats}
              </li>
            ))}
          </ul>
        </div>

        {/* Messages */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Contact Messages</h2>
          <ul className="max-h-60 overflow-y-auto">
            {messages.map((message, index) => (
              <li key={index} className="border-b py-1">
                <div className="text-sm">
                  <strong>{message.name}</strong> - {message.subject}
                </div>
                <div className="text-xs text-gray-500">{message.email}</div>
                <div className="text-xs text-gray-400">{new Date(message.createdAt).toLocaleDateString()}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Messages Section */}
      {messages.length > 0 && (
        <div className="mt-8 bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Messages Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {messages.map((message, index) => (
              <div key={index} className="border rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-800">{message.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs ${
                    message.status === 'unread' ? 'bg-red-100 text-red-800' : 
                    message.status === 'read' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-green-100 text-green-800'
                  }`}>
                    {message.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2"><strong>Subject:</strong> {message.subject}</p>
                <p className="text-sm text-gray-600 mb-2"><strong>Email:</strong> {message.email}</p>
                {message.phone && (
                  <p className="text-sm text-gray-600 mb-2"><strong>Phone:</strong> {message.phone}</p>
                )}
                <p className="text-sm text-gray-600 mb-2"><strong>Date:</strong> {new Date(message.createdAt).toLocaleDateString()}</p>
                <div className="mt-3">
                  <p className="text-sm text-gray-700"><strong>Message:</strong></p>
                  <p className="text-sm text-gray-600 mt-1 bg-white p-2 rounded border">
                    {message.message}
                  </p>
                </div>

                {/* Reply Section */}
                {message.reply && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-700"><strong>Your Reply:</strong></p>
                    <p className="text-sm text-gray-600 mt-1 bg-blue-50 p-2 rounded border">
                      {message.reply}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Replied on: {new Date(message.repliedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2">
                  {message.status === 'unread' && (
                    <button
                      onClick={() => markAsRead(message.id)}
                      className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                    >
                      Mark as Read
                    </button>
                  )}
                  {message.status !== 'replied' && (
                    <button
                      onClick={() => openReplyModal(message)}
                      className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600"
                    >
                      Reply
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {showReplyModal && selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Reply to Message</h2>
                <button
                  onClick={() => setShowReplyModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Original Message */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Original Message from {selectedMessage.name}</h3>
                <p className="text-sm text-gray-600 mb-2"><strong>Subject:</strong> {selectedMessage.subject}</p>
                <p className="text-sm text-gray-600 mb-2"><strong>Email:</strong> {selectedMessage.email}</p>
                <p className="text-sm text-gray-700"><strong>Message:</strong></p>
                <p className="text-sm text-gray-600 mt-1 bg-white p-2 rounded border">
                  {selectedMessage.message}
                </p>
              </div>

              {/* Reply Form */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Reply *
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows="5"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Type your reply here..."
                ></textarea>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowReplyModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReply}
                  disabled={isReplying || !replyText.trim()}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
                    isReplying || !replyText.trim()
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {isReplying ? 'Sending...' : 'Send Reply'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* You can add create/edit/delete modals or buttons here */}
    </div>
  );
}

export default AdminDashboard;

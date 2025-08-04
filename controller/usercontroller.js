const User = require('../model/modeluser.js');
const Booking = require('../model/modelbooking.js');
const Message = require('../model/modelmessage.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require("dotenv").config();
const isAdmin = require('../middleware/isAdmin.js');

const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const image = req.files?.length ? req.files[0].path : null;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "Please enter all required fields" });
    }

    const userExist = await User.findOne({ where: { username } });
    if (userExist) {
      return res.status(409).json({ success: false, message: "Username already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({ username, email, password: hashedPassword, image });

    return res.status(201).json({ success: true, user: newUser, message: "User created!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const login = async (req, res) => {
  res.send('Login successful');
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password', 'id'] } });
    
    if (users.length === 0) {
      const sampleUsers = [
        { username: 'admin', email: 'admin@example.com' },
        { username: 'john_doe', email: 'john@example.com' },
        { username: 'jane_smith', email: 'jane@example.com' },
        { username: 'bob_wilson', email: 'bob@example.com' }
      ];
      
      return res.json({ 
        success: true, 
        users: sampleUsers 
      });
    }
    
    res.json({ success: true, users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Error fetching users" });
  }
};

const updateUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const userExist = await User.findByPk(userId);
    if (!userExist) return res.status(404).json({ message: "User not found" });

    const { username, email, password } = req.body;
    const image = req.files?.length ? req.files[0].path : userExist.image;

    const updatedUser = await User.update(
      { username, email, password, image },
      { where: { id: userId } }
    );

    res.status(200).json({ success: true, message: "User updated", updatedUser });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const userExist = await User.findByPk(userId);
    if (!userExist) return res.status(404).json({ message: "User does not exist" });

    await User.destroy({ where: { id: userId } });
    res.status(200).json({ success: true, message: "User deleted!" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const findUser = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email is required" });

  try {
    const userExist = await User.findOne({ where: { email } });
    if (userExist) {
      return res.status(400).json({ success: false, message: "User already exists" });
    } else {
      return res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_TOKEN,
      { expiresIn: '7d' }
    );

    const refreshToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_TOKEN,
      { expiresIn: '30d' }
    );

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      refreshToken,
      role: user.role,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Login failed", error: error.message });
  }
};

const refreshToken = (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) {
    return res.status(401).json({ success: false, message: 'No refresh token provided' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);
    const newToken = jwt.sign(
      { id: decoded.id, email: decoded.email, role: decoded.role },
      process.env.JWT_TOKEN,
      { expiresIn: '7d' }
    );
    return res.status(200).json({ success: true, token: newToken, role: decoded.role });
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired refresh token' });
  }
};

const logout = (req, res) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });
  return res.status(200).json({ success: true, message: 'Logged out successfully' });
};

const createBooking = async (req, res) => {
  try {
    const { busName, busOperator, from, to, departureTime, arrivalTime, date, seats, selectedSeats, totalPrice } = req.body;
    const userId = req.user.id;

    if (!busName || !busOperator || !from || !to || !departureTime || !arrivalTime || !date || !seats || !selectedSeats || !totalPrice) {
      return res.status(400).json({ success: false, message: "Please provide all booking details" });
    }

    const newBooking = await Booking.create({
      userId,
      busName,
      busOperator,
      from,
      to,
      departureTime,
      arrivalTime,
      date,
      seats,
      selectedSeats,
      totalPrice
    });

    return res.status(201).json({ 
      success: true, 
      booking: newBooking, 
      message: "Booking created successfully!" 
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const bookings = await Booking.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });

    return res.json({
      success: true,
      bookings: bookings
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUserBuses = async (req, res) => {
  // Mock data for now
  return res.json({
    buses: [
      { name: 'Everest Express', route: 'Kathmandu-Pokhara', totalSeats: 40 },
      { name: 'Himalaya Deluxe', route: 'Pokhara-Lumbini', totalSeats: 30 }
    ]
  });
};

const getAdminBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      order: [['createdAt', 'DESC']]
    });

    // If no bookings exist, return sample data
    if (bookings.length === 0) {
      const sampleBookings = [
        {
          userName: 'John Doe',
          busName: 'Everest Express',
          date: '2025-01-15',
          seats: 2,
          totalPrice: 2400,
          status: 'confirmed'
        },
        {
          userName: 'Jane Smith',
          busName: 'Himalaya Deluxe',
          date: '2025-01-18',
          seats: 1,
          totalPrice: 1500,
          status: 'confirmed'
        },
        {
          userName: 'Bob Wilson',
          busName: 'Mountain View',
          date: '2025-01-20',
          seats: 3,
          totalPrice: 3300,
          status: 'confirmed'
        }
      ];
      
      return res.json({
        success: true,
        bookings: sampleBookings
      });
    }

    const formattedBookings = bookings.map(booking => ({
      userName: 'User', // We'll get this from user association later
      busName: booking.busName,
      date: booking.date,
      seats: booking.seats,
      totalPrice: booking.totalPrice,
      status: booking.status
    }));

    return res.json({
      success: true,
      bookings: formattedBookings
    });
  } catch (error) {
    console.error("Error fetching admin bookings:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAdminBuses = async (req, res) => {
  try {
    // For now, return mock data since we don't have a Bus model yet
    // In a real app, you would fetch from a Bus model
    return res.json({
      success: true,
      buses: [
        { name: 'Everest Express', route: 'Kathmandu-Pokhara', totalSeats: 40 },
        { name: 'Himalaya Deluxe', route: 'Pokhara-Lumbini', totalSeats: 30 },
        { name: 'Mountain View', route: 'Kathmandu-Chitwan', totalSeats: 35 }
      ]
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "Please enter all required fields" });
    }

    const userExist = await User.findOne({ where: { username } });
    if (userExist) {
      return res.status(409).json({ success: false, message: "Username already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdmin = await User.create({ 
      username, 
      email, 
      password: hashedPassword, 
      role: 'admin' 
    });

    return res.status(201).json({ 
      success: true, 
      user: { username: newAdmin.username, email: newAdmin.email, role: newAdmin.role }, 
      message: "Admin user created!" 
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: "Please provide all required fields" });
    }

    const newMessage = await Message.create({
      name,
      email,
      phone,
      subject,
      message
    });

    return res.status(201).json({ 
      success: true, 
      message: newMessage, 
      messageText: "Message sent successfully!" 
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAdminMessages = async (req, res) => {
  try {
    const messages = await Message.findAll({
      order: [['createdAt', 'DESC']]
    });

    // If no messages exist, create some sample messages for testing
    if (messages.length === 0) {
      const sampleMessages = [
        {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+977 9800000001',
          subject: 'Booking Inquiry',
          message: 'I would like to know about the bus schedule from Kathmandu to Pokhara.',
          status: 'unread'
        },
        {
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '+977 9800000002',
          subject: 'Cancellation Request',
          message: 'I need to cancel my booking for tomorrow. Please help me with the process.',
          status: 'read'
        },
        {
          name: 'Bob Johnson',
          email: 'bob@example.com',
          phone: '+977 9800000003',
          subject: 'Refund Request',
          message: 'My bus was cancelled due to weather. When will I receive my refund?',
          status: 'replied',
          reply: 'Thank you for contacting us. Your refund will be processed within 3-5 business days.',
          repliedAt: new Date()
        }
      ];

      await Message.bulkCreate(sampleMessages);
      
      // Fetch the newly created messages
      const newMessages = await Message.findAll({
        order: [['createdAt', 'DESC']]
      });

      return res.json({
        success: true,
        messages: newMessages
      });
    }

    return res.json({
      success: true,
      messages: messages
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const replyToMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const { reply } = req.body;

    console.log("Reply request received:", { messageId, reply });

    if (!reply) {
      return res.status(400).json({ success: false, message: "Reply content is required" });
    }

    const message = await Message.findByPk(messageId);
    if (!message) {
      console.log("Message not found with ID:", messageId);
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    console.log("Found message:", message.toJSON());

    // Update message status to replied and add reply content
    await message.update({
      status: 'replied',
      reply: reply,
      repliedAt: new Date()
    });

    console.log("Message updated successfully");

    return res.status(200).json({ 
      success: true, 
      message: "Reply sent successfully!",
      updatedMessage: message
    });
  } catch (error) {
    console.error("Error in replyToMessage:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const markMessageAsRead = async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await Message.findByPk(messageId);
    if (!message) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    await message.update({ status: 'read' });

    return res.status(200).json({ 
      success: true, 
      message: "Message marked as read",
      updatedMessage: message
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const testAdmin = async (req, res) => {
  try {
    return res.json({
      success: true,
      message: "Admin endpoint is working",
      data: {
        users: [],
        bookings: [],
        buses: [
          { name: 'Everest Express', route: 'Kathmandu-Pokhara', totalSeats: 40 },
          { name: 'Himalaya Deluxe', route: 'Pokhara-Lumbini', totalSeats: 30 }
        ],
        messages: [
          {
            id: 1,
            name: 'Test User',
            email: 'test@example.com',
            subject: 'Test Message',
            message: 'This is a test message',
            status: 'unread',
            createdAt: new Date()
          }
        ]
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createUser,
  login,
  getAllUsers,
  updateUser,
  deleteUser,
  findUser,
  loginUser,
  refreshToken,
  logout,
  isAdmin,
  getUserBookings,
  getUserBuses,
  getAdminBookings,
  getAdminBuses,
  createAdmin,
  createBooking,
  createMessage,
  getAdminMessages,
  replyToMessage,
  markMessageAsRead,
  testAdmin
};

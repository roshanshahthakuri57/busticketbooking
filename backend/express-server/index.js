const express = require('express');
require("dotenv").config();
const { sequelize, connectDB } = require('./DB/database.js');
const User = require('./model/modeluser.js');
const Booking = require('./model/modelbooking.js');
const Message = require('./model/modelmessage.js');
const app = express();

const PORT = process.env.PORT || 5005;
const cors = require('cors');
const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

app.get('/', (req, res) => {
  res.send('hello roshan');
});

app.get('/about', (req, res) => {
  res.send('Hello, World! Welcome to Express.js server.');
});

app.use('/api/use', require('./router/userrouter'));

const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ force: false, alter: false });
    
    try {
      await sequelize.query(`
        CREATE TABLE IF NOT EXISTS Bookings (
          id INT AUTO_INCREMENT PRIMARY KEY,
          userId INT NOT NULL,
          busName VARCHAR(255) NOT NULL,
          busOperator VARCHAR(255) NOT NULL,
          \`from\` VARCHAR(255) NOT NULL,
          \`to\` VARCHAR(255) NOT NULL,
          departureTime VARCHAR(255) NOT NULL,
          arrivalTime VARCHAR(255) NOT NULL,
          date DATE NOT NULL,
          seats INT NOT NULL,
          selectedSeats JSON NOT NULL,
          totalPrice DECIMAL(10,2) NOT NULL,
          status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
          createdAt DATETIME NOT NULL,
          updatedAt DATETIME NOT NULL
        )
      `);
      console.log("Booking table created successfully");
    } catch (error) {
      console.log("Booking table already exists or error creating it:", error.message);
    }

    try {
      await sequelize.query(`
        CREATE TABLE IF NOT EXISTS Messages (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          phone VARCHAR(255),
          subject VARCHAR(255) NOT NULL,
          message TEXT NOT NULL,
          status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
          reply TEXT,
          repliedAt DATETIME,
          createdAt DATETIME NOT NULL,
          updatedAt DATETIME NOT NULL
        )
      `);
      console.log("Messages table created successfully");
      
      const [results] = await sequelize.query("DESCRIBE Messages");
      console.log("Messages table structure:", results);
      
      const hasReply = results.some(col => col.Field === 'reply');
      const hasRepliedAt = results.some(col => col.Field === 'repliedAt');
      
      if (!hasReply) {
        await sequelize.query("ALTER TABLE Messages ADD COLUMN reply TEXT");
        console.log("Added reply column to Messages table");
      }
      
      if (!hasRepliedAt) {
        await sequelize.query("ALTER TABLE Messages ADD COLUMN repliedAt DATETIME");
        console.log("Added repliedAt column to Messages table");
      }
      
      const [messageCount] = await sequelize.query("SELECT COUNT(*) as count FROM Messages");
      if (messageCount[0].count === 0) {
        await sequelize.query(`
          INSERT INTO Messages (name, email, phone, subject, message, status, createdAt, updatedAt) VALUES
          ('John Doe', 'john@example.com', '+977 9800000001', 'Booking Inquiry', 'I would like to know about the bus schedule from Kathmandu to Pokhara.', 'unread', NOW(), NOW()),
          ('Jane Smith', 'jane@example.com', '+977 9800000002', 'Cancellation Request', 'I need to cancel my booking for tomorrow. Please help me with the process.', 'read', NOW(), NOW()),
          ('Bob Johnson', 'bob@example.com', '+977 9800000003', 'Refund Request', 'My bus was cancelled due to weather. When will I receive my refund?', 'replied', NOW(), NOW())
        `);
        console.log("Added sample messages to Messages table");
      }
    } catch (error) {
      console.log("Messages table already exists or error creating it:", error.message);
    }
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();

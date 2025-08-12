const express = require('express');
const route = express.Router();

const usercontroller = require('../controller/usercontroller');
const authGuard = require('../middleware/authGuard');
const isAdmin = require('../middleware/isAdmin');
const { fileUpload } = require('../middleware/multer');

route.post('/createUser', fileUpload('image'), usercontroller.createUser);
route.post('/createAdmin', usercontroller.createAdmin);
route.post('/loginUser', usercontroller.loginUser);
route.get('/getallUsers', usercontroller.getAllUsers);
route.put('/updateUsers/:id', fileUpload('image'), usercontroller.updateUser);
route.delete('/deleteUsers/:id', usercontroller.deleteUser);
route.post('/findUser', usercontroller.findUser);
route.post('/refresh-token', usercontroller.refreshToken);
route.post('/logout', usercontroller.logout);
route.post('/createBooking', authGuard, usercontroller.createBooking);
route.post('/createMessage', usercontroller.createMessage);
route.get('/user/bookings', authGuard, usercontroller.getUserBookings);
route.get('/user/buses', authGuard, usercontroller.getUserBuses);
route.get('/admin/bookings', usercontroller.getAdminBookings);
route.get('/admin/buses', usercontroller.getAdminBuses);
route.get('/admin/messages', usercontroller.getAdminMessages);
route.get('/admin/test', usercontroller.testAdmin);
route.post('/admin/messages/:messageId/reply', usercontroller.replyToMessage);
route.put('/admin/messages/:messageId/read', usercontroller.markMessageAsRead);

module.exports = route;

const express = require('express');
const protectedRoute = require('../middleware/authMiddleware');
const { sendMessages, getMessages } = require('../controller/messageController');

const router = express.Router();

router.route("/").post(protectedRoute, sendMessages); 
router.route("/:chatId").get(protectedRoute, getMessages) 

module.exports = router
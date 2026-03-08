const express = require('express');
const { registerUser, authUser, getUsers } = require('../controller/userController')
const protectedRoute = require("./../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser)
router.route("/login").post(authUser);
router.route("/").get(protectedRoute, getUsers)

module.exports = router;

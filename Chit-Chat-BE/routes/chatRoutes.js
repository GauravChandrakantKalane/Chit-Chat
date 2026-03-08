const {
  accessChat,
  getChats,
  createGroupChat,
  renameGroup,
  addToGroup,
  removeFromGroup,
} = require("../controller/chatController");
const protectedRoute = require("../middleware/authMiddleware");
const Chat = require("./../models/chatModel");
const express = require("express");


const router = express.Router();

router
  .route("/")
  .get(protectedRoute, getChats)
  .post(protectedRoute, accessChat);
router.route("/group")
    .post(protectedRoute, createGroupChat)
    .put(protectedRoute, renameGroup);
router.route("/groupAdd").put(protectedRoute, addToGroup)
router.route("/groupremove").put(protectedRoute, removeFromGroup);

module.exports = router;
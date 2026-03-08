const express = require('express');
const expressAsyncHandler = require('express-async-handler');
const Message = require("./../models/messageModel");
const User = require("./../models/userModel");
const Chat = require('../models/chatModel');


const sendMessages = expressAsyncHandler(async (req, res) => {
  try {
      const { chatId, content } = req.body;
      if (!content || !chatId) {
          return res.sendStatus(400);
      }
    const newMessage = {
      sender: req.user._id,
      content: content,
      chat: chatId,
      };
      
      let message = await Message.create(newMessage);
      message = await message.populate('sender', 'name pic');
      message = await message.populate('chat');
      message = await User.populate(message, {
          path: 'chat.users',
          select: 'name pic email'
      });

      await Chat.findByIdAndUpdate(chatId, { latestMessage: message });
      res.json(message)
  } catch (err) {
    res.status(400);
    throw new Error(err.message);
  }
});


const getMessages = expressAsyncHandler(async (req, res) => {
    try {
        const { chatId } = req.params;
        if (!chatId) {
            return res.sendStatus(400);
        }

        const messages = await Message.find({ chat: chatId }).populate("sender", "name pic email").populate('chat');
        res.json(messages)
    } catch (err) {
         res.status(400);
         throw new Error(err.message);
    }
});

module.exports =  { sendMessages, getMessages };
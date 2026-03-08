const expressAsyncHandler = require("express-async-handler");
const Chat = require("./../models/chatModel");
const User = require("../models/userModel");

const accessChat = expressAsyncHandler(async (req, res) => {
    const { userId } = req.body;
console.log("USER ID", userId)
    if (!userId) {
        return res.sendStatus(400)
    }

    var isChat = await Chat.find({
        isGroupChat: false,
        $and: [
            { users: { $elemMatch: { $eq: req.user._id } } },
            { users: { $elemMatch: { $eq: userId } } }
        ]
    }).populate("users", "-password").populate("latestMessage");

    isChat = await User.populate(isChat, {
        path: 'latestMessage.sender',
        select: "name pic email"
    });

    if (isChat.length > 0) {
        res.send(isChat[0])
    } else {
        let chatData = {
            chatName: "sender",
            isGroupChat: false,
            users: [req.user._id, userId]
        }

        try {
            const createdChat = await Chat.create(chatData);
            const fullChat = await Chat.findOne({ _id: createdChat._id }).populate('users', "-password");
            res.status(200).send(fullChat)
        } catch (err) {
            res.status(400);
            throw new Error(err.message)
        }
    }
});

const getChats = expressAsyncHandler(async (req, res) => {
    try {

        let chats = await Chat.find({
          users: { $elemMatch: { $eq: req.user._id } }
        })
          .populate("users", "-password")
          .populate("groupAdmin", "-password")
          .populate("latestMessage")
          .sort({ updatedAt: -1 });
        chats = await User.populate(chats, { path: "latestMessage.sender", select: "name pic email" });
        res.status(200)
        res.send(chats)
    } catch (err) {
         res.status(400);
         throw new Error(err.message);
    }
})

const createGroupChat = expressAsyncHandler(async (req, res) => { 
    if (!req.body.users || !req.body.name) {
        res.status(400);
        throw new Error("Please provide all fields")
    }

    let users = JSON.parse(req.body.users);
    if (users.length < 2) {
         res.status(400);
        throw new Error('More than 2 users are required to for the group')
    }

    users.push(req.user);
    try {
        const groupChat = await Chat.create({
            chatName: req.body.name,
            isGroupChat: true,
            users: users,
            groupAdmin: req.user._id
        });

        const fullGroupChat = await Chat.findOne({ _id: groupChat._id }).populate('users', '-password').populate("groupAdmin", '-password');
        res.status(200).send(fullGroupChat);
        
    } catch (err) {
        res.status(400);
        throw new Error(err.message)
    }
});

const renameGroup = expressAsyncHandler(async (req, res) => {
    const { chatId, name } = req.body;
    const updatedChat = await Chat.findByIdAndUpdate(chatId, { chatName: name }, { new: true }).populate("users", "-password").populate("groupAdmin", "-password");
    if (!updatedChat) {
        res.status(400);
        throw new Error("Chat not found");
    } else {
        res.json(updatedChat)
    }
});

const addToGroup = expressAsyncHandler(async (req, res) => {
    try {
        const { chatId, userId } = req.body;
        const chat = await Chat.findById(chatId);

        const alreadyAdded = chat.users.some(
          (user) => user.toString() === userId.toString(),
        );

        if (alreadyAdded) {
          return res.status(400).json({ message: "User already in the group" });
        }

        const added = await Chat.findByIdAndUpdate(chatId, { $push: { users: userId } }, { new: true }).populate("users", "-password").populate("groupAdmin", "-password");

        if (!added) {
            res.status(404);
            throw new Error('Chat not found');
        } else {
            res.json(added);
        }

    } catch (err) {
        console.log("ERROR",err)
        throw new Error('Something went wrong')
    }
});

const removeFromGroup = expressAsyncHandler(async (req, res) => {
    try {
        const { chatId, userId } = req.body;
        const removed = await Chat.findByIdAndUpdate(chatId, { $pull: { users: userId } }, { new: true }).populate('users', "-password").populate('groupAdmin', "-password");
        if (!removed) {
            res.status(404);
            throw new Error('Chat not found');
        } else {
            res.json(removed);
        }
    } catch (err) {
        throw new Error('Something went wrong')
    }
})
module.exports = { accessChat, getChats,createGroupChat, renameGroup, addToGroup, removeFromGroup};
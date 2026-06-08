const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const dbConnection = require('./config/db');
const userRoutes = require("./routes/userRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const { Server } = require('socket.io');
const { createServer } = require('http')
const path = require('path')
dotenv.config();
dbConnection();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/user", userRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/message", messageRoutes);


const __dirname1 = path.resolve();
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname1, "/Chit-Chat-FE/build")))

  app.get('/*splat', (req, res) => {
    res.sendFile(path.resolve(__dirname1, "Chit-Chat-FE", "build", "index.html"))
  })
}

app.use(notFound);
app.use(errorHandler)

const PORT = process.env.PORT || 9000
const httpServer = createServer(app);
const io = new Server(httpServer, {
  pingTimeout: 60000,
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on('connection', (socket) => {
  socket.on('setup', (userData) => {
    socket.join(userData?._id)
    socket.emit('connected')
  })

  socket.on('join chat', (room) => {
    socket.join(room)
  })

  socket.on('new message', (newMessage) => {
    var chat = newMessage.chat
    if (!chat.users) return console.log("Chat.users not defined")

    chat.users.forEach(user => {
      if (user?._id == newMessage?.sender?._id) return

      socket.in(user?._id).emit('message recieved', newMessage)
    })
  })

  socket.on('typing', (room) => {
    socket.in(room).emit('typing', room)
  })
  socket.on("stop typing", (room) => {
    socket.in(room).emit("stop typing", room);
  });
})

httpServer.listen(PORT, () => {
  console.log(`SERVER RUNNING ON ${PORT}`);
});

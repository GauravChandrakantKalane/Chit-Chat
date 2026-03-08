const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const dbConnection = require('./config/db');
const userRoutes = require("./routes/userRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
dotenv.config();
dbConnection();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/user", userRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/message", messageRoutes);

app.use(notFound);
app.use(errorHandler)

const PORT = process.env.PORT || 9000
app.listen(PORT, () => { console.log(`SERVER RUNNING ON ${PORT}`) });
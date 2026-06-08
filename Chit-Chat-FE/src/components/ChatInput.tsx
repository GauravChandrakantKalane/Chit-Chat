import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../utils';
import { useDispatch, useSelector } from 'react-redux';
import { addNewMessage } from '../redux/feature/selectedChatMessage';

function ChatInput({
  socket,
  handleTypingHandler,
}: {
  socket: any;
  handleTypingHandler:any;
}) {
  const [newMessage, setNewMessage] = useState("");
  const { data } = useSelector((state: any) => state.user);
  const selectedChatUser = useSelector((state: any) => state.selectedChatUser);
  const dispatch = useDispatch();

  const handleMessageSubmission = async (e: any) => {
    if (e.key === "Enter" && newMessage) {
      try {
        const config = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data?.token}`,
          },
        };
        const inputData = {
          chatId: selectedChatUser?._id,
          content: newMessage,
        };
        setNewMessage("");
        const response = await axios.post(
          `${BASE_URL}message`,
          inputData,
          config,
        );
        if (response?.status === 200) {
          dispatch(addNewMessage(response?.data));
          socket.emit("new message", response?.data);
        }
      } catch (err: any) {
        console.error("Error while submitting message", err.response);
      }
    }
  };

  useEffect(() => {
    if (!socket) return;

    const handleMessageRecieved = (newMessage: any) => {
      if (selectedChatUser?._id !== newMessage?.chat?._id) {
        // Notify
      } else {
        dispatch(addNewMessage(newMessage));
      }
    };

    socket.on("message recieved", handleMessageRecieved);

    return () => {
      socket.off("message recieved", handleMessageRecieved);
    };
  }, [socket, selectedChatUser, dispatch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);
    handleTypingHandler();
  };
  return (
    <div className="w-full mt-4 bg-slate-950/55 border border-slate-800 py-3 px-5 rounded-2xl flex flex-row justify-between items-center overflow-hidden focus-within:ring-2 focus-within:ring-accent-teal/80 focus-within:border-transparent transition-all duration-300 shadow-inner">
      <input
        value={newMessage}
        onChange={handleInputChange}
        onKeyDown={handleMessageSubmission}
        placeholder="Type a message..."
        className="text-sm md:text-base flex flex-1 border-none outline-none flex-wrap max-w-full text-slate-100 placeholder-slate-500 bg-transparent"
      />
      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider bg-slate-900 border border-white/5 px-2.5 py-1 rounded-lg ml-2 select-none shrink-0 shadow-sm">
        Enter
      </div>
    </div>
  );
}

export default ChatInput
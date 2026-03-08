import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./feature/userSlice"
import selectedChatdUserReducer from "./feature/selectedChatUserSlice";
import chatUserReducer from "./feature/chatUserSlice";
import selectedChatUserMessage from "./feature/selectedChatMessage"


export const store = configureStore({
  reducer: {
    user: userReducer,
    selectedChatUser: selectedChatdUserReducer,
    chatUser: chatUserReducer,
    selectedChatUserMessage: selectedChatUserMessage,
  },
});


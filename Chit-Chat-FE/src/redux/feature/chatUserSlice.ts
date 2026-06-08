import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../utils/types";
 
const initialState:User[] =[]

const chatUserSlice = createSlice({
  name: "chatUser",
  initialState,
  reducers: {
    addChatUser: (state, action: PayloadAction<User>) => {
      state.unshift(action.payload);
    },
    // If replacing with array of users
    setChatUsers: (_state, action: PayloadAction<User[]>) => {
      return action.payload;
    },
  },
});

export const {setChatUsers, addChatUser } = chatUserSlice.actions;
export default chatUserSlice.reducer;
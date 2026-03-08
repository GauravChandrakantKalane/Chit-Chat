import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../utils/types";

interface Chat {
  _id: string,
  chatName: string,
  isGroupChat: boolean,
  users: User[],
  latestMessage?: string,
  groupAdmin?: User,
  isArchived:boolean
}

const initialState: Chat | null = null;

const selectedChatUserSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
      selectChatUser: (state, action) => {
          return state = action.payload;
    },
    addUserInChat: (state:Chat | null, action: PayloadAction<User>) => {
      if (!state) return;

      state.users.push(action.payload);
    },
    removeUserFromChat: (state: Chat | null, action: PayloadAction<string>) => {
      if (!state) return;
      state.users.filter((val:User) => val._id != action.payload)
    },
    renameChatName: (state: Chat | null, action: PayloadAction<string>) => {
      if (!state) return;
      state.chatName = action.payload;
    }
  },
});

export const { selectChatUser, addUserInChat, removeUserFromChat, renameChatName } =
  selectedChatUserSlice.actions;
export default selectedChatUserSlice.reducer;
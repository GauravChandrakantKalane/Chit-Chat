import { createSlice } from "@reduxjs/toolkit";

const initialState :any[]= [];

const selectedChatMessageSlice = createSlice({
    name: "chatMessageSlice",
    initialState,
    reducers: {
        addAllMessages: (state, action) => {
           return state = action.payload;
        },
        addNewMessage: (state, action) => {
            state.push(action.payload);
        }
    }
})

export const { addAllMessages, addNewMessage } = selectedChatMessageSlice.actions;
export default selectedChatMessageSlice.reducer;
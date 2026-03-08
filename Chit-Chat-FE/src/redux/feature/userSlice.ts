import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: null,
    isLoggedIn:false
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.data = action.payload;
            state.isLoggedIn = true;
        },
        removeUser: (state,) => {
            state.data = null;
            state.isLoggedIn = false
        }
    }
}
)

export const { addUser, removeUser } = userSlice.actions
export default userSlice.reducer
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: [],
    isAuthentication: false,
    error: null
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
            state.isAuthentication = true;
        },
        Logout: (state) => {
            state.user = null;
            state.isAuthentication = false;
            state.error = null;
        }
    }
})

export const {setUser, Logout} = userSlice.actions;

export default userSlice;
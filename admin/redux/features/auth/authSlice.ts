import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: "",
  token: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userRegistration: (state, action) => {
      state.token = action.payload.token;
    },
    userLogin: (state, action) => {
      state.token = action.payload.accessToken;
      state.user = action.payload.user;
    },
    userLogout: (state) => {
      state.user = "";
      state.token = "";
    },
  },
});

export const { userRegistration, userLogin, userLogout } = authSlice.actions;
export default authSlice.reducer;

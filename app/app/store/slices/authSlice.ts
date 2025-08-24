import { createSlice } from "@reduxjs/toolkit";

export default createSlice({
  name: "auth",
  initialState: {
    token: "",
    isAuth: false,
  },
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.isAuth = true;
    },
    logout: (state, action) => {
      state.token = "";
      state.isAuth = false;
    },
  },
});

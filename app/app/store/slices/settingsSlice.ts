import { createSlice } from "@reduxjs/toolkit";

export default createSlice({
  name: "settings",
  initialState: {
    biometrics: false,
    verified: true,
  },
  reducers: {
    updateBiometrics: (state, action) => {
      state.biometrics = !state.biometrics;
    },
    controlVerify: (state, action) => {
      state.verified = action.payload.set;
    },
  },
});

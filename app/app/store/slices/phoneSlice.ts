import { createSlice } from "@reduxjs/toolkit";

export default createSlice({
  name: "phone",
  initialState: {
    no: "",
    code: "+234",
    country: { name: "Nigeria" },
  },
  reducers: {
    update: (state, action) => {
      state.no =
        Array.from(action.payload.value)[0] == 0
          ? action.payload.value.slice(1)
          : action.payload.value;
    },
    updateCode: (state, action) => {
      state.code = action.payload.code;
    },
    updateCountry: (state, action) => {
      state.country = action.payload.country;
    },
  },
});

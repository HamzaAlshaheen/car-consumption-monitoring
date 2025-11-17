import { createSlice } from "@reduxjs/toolkit";

const authFormSlice = createSlice({
  name: "authForm",
  initialState: {
    email: "",
    password: "",
  },
  reducers: {
    setEmail(state, action) {
      state.email = action.payload;
    },
    setPassword(state, action) {
      state.password = action.payload;
    },
    resetForm(state) {
      state.email = "";
      state.password = "";
    },
  },
});

export const { setEmail, setPassword, resetForm } = authFormSlice.actions;
export default authFormSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import entrySlice from "./entrySlice";
import inputSlice from "./inputSlice"
import authFormSlice from "./emailSlice"


const store = configureStore({
  reducer: {
    entry: entrySlice,
    input: inputSlice,
    formSlice: authFormSlice,
  }


})

export default store;
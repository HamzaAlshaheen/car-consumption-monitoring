import { createSlice } from '@reduxjs/toolkit'

const entrySlice = createSlice({
  name: 'newEntry',
  initialState: false,
  reducers: {
    setNewEntry: () => true,
    resetNewEntry: () => false,
  }
})

export const { setNewEntry, resetNewEntry } = entrySlice.actions
export default entrySlice.reducer
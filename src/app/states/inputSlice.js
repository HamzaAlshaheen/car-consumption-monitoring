import { createSlice } from "@reduxjs/toolkit"; 

const inputSlice = createSlice({
    name: "input",
    initialState: [],

    reducers: {
        addEntry: (state, action) => {
            const newEntry = {
                id: Date.now(), 
                ...action.payload
            }
            state.push(newEntry)
        },
        deleteEntry: (state, action) => {
            return state.filter(entry => entry.id !== action.payload)
        },
        setInitialData: (state, action) => {
            return action.payload
        }
    }
})

export const { addEntry, deleteEntry, setInitialData } = inputSlice.actions;
export default inputSlice.reducer;
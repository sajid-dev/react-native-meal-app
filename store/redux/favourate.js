import { createSlice } from '@reduxjs/toolkit';

const favourateSlice = createSlice({
    name: 'favourate',
    initialState: {
        ids: []
    },
    reducers: {
        addFavourate: (state, action) => {
            state.ids.push(action.payload);
        },
        removeFavourate: (state, action) => {
            state.ids = state.ids.filter((id) => id !== action.payload);
        }
    }
});

export const { addFavourate, removeFavourate } = favourateSlice.actions;
export default favourateSlice.reducer;
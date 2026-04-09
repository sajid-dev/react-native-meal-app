import { configureStore } from '@reduxjs/toolkit';
import favourateReducer from './favourate';

const store = configureStore({
    reducer: {
      favourateMeal: favourateReducer,
    },
});

export default store;
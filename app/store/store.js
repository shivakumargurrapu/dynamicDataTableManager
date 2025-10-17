// app/store/store.js
'use client';

import { configureStore } from '@reduxjs/toolkit';
import tableReducer from './tableSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      table: tableReducer,
    },
  });
};
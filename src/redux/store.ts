import { fakeApi } from "@/redux/fakeApi/fakeApi";
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from '@reduxjs/toolkit/query'

export const store = configureStore({
  reducer: {
    [fakeApi.reducerPath]: fakeApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat(fakeApi.middleware),
  
});

setupListeners(store.dispatch)

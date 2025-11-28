import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { ordersSlice } from "./order/ordersSlice";
import { listenerMiddleware } from "./order/orderListener";
import { technicianSlice } from "./technician/technicianSlice";

export const store = configureStore({
  reducer: {
    orders: ordersSlice.reducer,
    technicians: technicianSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

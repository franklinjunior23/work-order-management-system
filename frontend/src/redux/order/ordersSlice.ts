import { createSlice } from "@reduxjs/toolkit";
import type { IOrder } from "../../types/models/order";
import {
  createOrder,
  getOrderById,
  getOrders,
  updateStatusOrder,
} from "./orderThunks";

interface OrderSlaceState {
  orders: IOrder[];
  selectedOrder: IOrder | null; // <-- nuevo campo

  fetchLoading: boolean;
  fetchError: string | null;

  fetchOneLoading: boolean;
  fetchOneError: string | null;

  createLoading: boolean;
  createError: string | null;

  updateLoading: boolean;
  updateError: string | null;
}

const initialState: OrderSlaceState = {
  orders: [],
  selectedOrder: null,

  fetchLoading: false,
  fetchError: null,

  fetchOneLoading: false,
  fetchOneError: null,

  createLoading: false,
  createError: null,

  updateLoading: false,
  updateError: null,
} satisfies OrderSlaceState as OrderSlaceState;

export const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearSelectedOrder(state) {
      state.selectedOrder = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Orders
    builder.addCase(getOrders.pending, (state) => {
      state.fetchLoading = true;
      state.fetchError = null;
    });
    builder.addCase(getOrders.fulfilled, (state, action) => {
      state.fetchLoading = false;
      state.orders = action.payload;
    });
    builder.addCase(getOrders.rejected, (state, action) => {
      state.fetchLoading = false;
      state.fetchError = action.payload as string;
    });

    // Create Order
    builder.addCase(createOrder.pending, (state) => {
      state.createLoading = true;
      state.createError = null;
    });
    builder.addCase(createOrder.fulfilled, (state, action) => {
      state.createLoading = false;
      state.orders.push(action.payload.body);
    });
    builder.addCase(createOrder.rejected, (state, action) => {
      state.createLoading = false;
      state.createError = action.payload as string;
    });

    // PATCH Order
    builder.addCase(updateStatusOrder.pending, (state) => {
      state.updateLoading = true;
      state.updateError = null;
    });
    builder.addCase(updateStatusOrder.fulfilled, (state, action) => {
      state.updateLoading = false;
      const updatedOrder = action.payload.body;
      const findOrder = state.orders.find((o) => o.id === updatedOrder.id);
      if (findOrder) {
        Object.assign(findOrder, updatedOrder);
      }
      if (state.selectedOrder?.id === updatedOrder.id) {
        state.selectedOrder = updatedOrder;
      }
    });
    builder.addCase(updateStatusOrder.rejected, (state, action) => {
      state.updateLoading = false;
      state.updateError = action.payload as string;
    });

    // Get Order By ID
    builder.addCase(getOrderById.pending, (state) => {
      state.fetchOneLoading = true;
      state.fetchOneError = null;
    });
    builder.addCase(getOrderById.fulfilled, (state, action) => {
      state.fetchOneLoading = false;
      state.selectedOrder = action.payload;
    });
    builder.addCase(getOrderById.rejected, (state, action) => {
      state.fetchOneLoading = false;
      state.fetchOneError = action.payload as string;
    });
  },
});

export const selectOrders = (state: { orders: OrderSlaceState }) =>
  state.orders.orders;
export const { clearSelectedOrder } = ordersSlice.actions;
export default ordersSlice.reducer;

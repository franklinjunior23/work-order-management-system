import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  CreateOrderRequest,
  GetOrderByIdRequest,
  GetOrderRequest,
  UpdateStatusOrderRequest,
  type CreateOrderData,
  type UpdateOrderData,
} from "../../api/order";

export const getOrders = createAsyncThunk(
  "orders/getOrders",
  async (_, { rejectWithValue }) => {
    try {
      const res = await GetOrderRequest();
      return res;
    } catch (err) {
      const error = err as unknown as {
        response?: { data?: { error: { message: string } } };
        message: string;
      };
      return rejectWithValue(
        error.response?.data?.error?.message ||
          error.message ||
          "Error [FETCH] orden"
      );
    }
  }
);

export const getOrderById = createAsyncThunk(
  "orders/getOrderById",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await GetOrderByIdRequest(id);
      return res;
    } catch (err) {
      const error = err as unknown as {
        response?: { data?: { error: { message: string } } };
        message: string;
      };
      return rejectWithValue(
        error.response?.data?.error?.message ||
          error.message ||
          "Error [FETCH BY ID] orden"
      );
    }
  }
);

export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async (orderData: CreateOrderData, { rejectWithValue }) => {
    try {
      const res = await CreateOrderRequest(orderData);
      return res;
    } catch (err) {
      const error = err as unknown as {
        response?: { data?: { error: { message: string } } };
        message: string;
      };
      return rejectWithValue(
        error.response?.data?.error?.message ||
          error.message ||
          "Error [CREATE] orden"
      );
    }
  }
);

export const updateStatusOrder = createAsyncThunk(
  "orders/updateOrder",
  async (
    { id, orderData }: { id: number; orderData: UpdateOrderData },
    { rejectWithValue }
  ) => {
    try {
      const res = await UpdateStatusOrderRequest(id, orderData);
      return res;
    } catch (err) {
      const error = err as unknown as {
        response?: { data?: { error: { message: string } } };
        message: string;
      };
      return rejectWithValue(
        error.response?.data?.error?.message ||
          error.message ||
          "Error [UPDATE] orden"
      );
    }
  }
);

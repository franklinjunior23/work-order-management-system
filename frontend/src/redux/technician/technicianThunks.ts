import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetTechniciansRequest } from "../../api/technician";

export const getTechnicians = createAsyncThunk(
  "technicians/getTechnicians",
  async (_, { rejectWithValue }) => {
    try {
      const res = await GetTechniciansRequest();
      return res;
    } catch (err) {
      const error = err as unknown as {
        response?: { data?: { error: { message: string } } };
        message: string;
      };
      return rejectWithValue(
        error.response?.data?.error?.message ||
          error.message ||
          "Error [FETCH] technician"
      );
    }
  }
);

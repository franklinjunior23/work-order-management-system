import { createSlice } from "@reduxjs/toolkit";
import type { Itechnician } from "../../types/models/technician";
import { getTechnicians } from "./technicianThunks";

interface InitState {
  technicians: Itechnician[];
  fetchLoading: boolean;
  fetchError: string | null;
}

const initialState: InitState = {
  technicians: [],
  fetchLoading: false,
  fetchError: null,
};

export const technicianSlice = createSlice({
  name: "technician",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch Technicians
    builder.addCase(getTechnicians.pending, (state) => {
      state.fetchLoading = true;
      state.fetchError = null;
    });
    builder.addCase(getTechnicians.fulfilled, (state, action) => {
      state.fetchLoading = false;
      state.technicians = action.payload;
    });
    builder.addCase(getTechnicians.rejected, (state, action) => {
      state.fetchLoading = false;
      state.fetchError = action.payload as string;
    });
  },
});

export default technicianSlice.reducer;

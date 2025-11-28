// store/ordersFilters.ts
import { create } from "zustand";

interface FiltersState {
  status: string | null;
  client: string;
  setStatus: (status: string | null) => void;
  setClient: (client: string) => void;
  setFilters: (filters: { status: string; client: string }) => void;
}

export const useFilters = create<FiltersState>((set) => ({
  status: null,
  client: "",
  setStatus: (status) => set({ status }),
  setClient: (client) => set({ client }),
  setFilters: (filters) => set(filters),
}));

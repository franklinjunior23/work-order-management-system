import { create } from "zustand";

interface ViewMode {
  modeList: "table" | "cards";
  setModeList: (mode: "table" | "cards") => void;
}

const useViewMode = create<ViewMode>((set) => ({
  modeList: "table",
  setModeList: (mode) => set({ modeList: mode }),
}));

export default useViewMode;

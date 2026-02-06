import { create } from "zustand"

export const useUIStore = create((set) => ({
    sidebarOpen: false,
    setSidebarStatus: (value) => set({ sidebarOpen: value }),
    toggleSidebarStatus: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));


export const useLoadStore = create((set) => ({
    isLoading: false,
    // toggleLoader: () => set((state) => ({ isLoading: !state.isLoading })),
    setLoading: (value) => set({ isLoading: value }),
}))
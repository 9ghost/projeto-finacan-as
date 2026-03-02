import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  sidebarOpen: boolean;
  filterText: string;
  filterCategory: string;
  filterType: string;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setFilterText: (text: string) => void;
  setFilterCategory: (category: string) => void;
  setFilterType: (type: string) => void;
  resetFilters: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: false,
      filterText: '',
      filterCategory: '',
      filterType: '',
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setFilterText: (text) => set({ filterText: text }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setFilterType: (type) => set({ filterType: type }),
      resetFilters: () => set({ filterText: '', filterCategory: '', filterType: '' }),
    }),
    {
      name: 'financaviva-ui-storage',
      partialize: () => ({}),
    }
  )
);

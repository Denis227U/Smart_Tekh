import { create } from 'zustand';
import type { SearchModalStore } from './types';

export const useSearchModalStore = create<SearchModalStore>((set) => ({
  isOpen: false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
}));

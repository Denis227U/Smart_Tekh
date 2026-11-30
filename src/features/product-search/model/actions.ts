import { useSearchModalStore } from './store';
import type { SearchModalActions } from './types';

export const useOpenSearchModal = () =>
  useSearchModalStore((state: SearchModalActions) => state.openModal);
export const useCloseSearchModal = () =>
  useSearchModalStore((state: SearchModalActions) => state.closeModal);

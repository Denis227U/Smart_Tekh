import { useSearchModalStore } from './store';
import type { SearchModalState } from './types';

export const useIsSearchModalOpen = () =>
  useSearchModalStore((state: SearchModalState) => state.isOpen);

'use client';

import { useSearchModalStore } from '../../model/store';
import { SearchModalContent } from './search-modal-content';

export function SearchModal() {
  const isOpen = useSearchModalStore((state) => state.isOpen);
  const closeModal = useSearchModalStore((state) => state.closeModal);

  if (!isOpen) return null;

  return <SearchModalContent onClose={closeModal} />;
}

'use client';

import { useRef } from 'react';
import { Modal } from '@/src/shared/ui/client';
import { Container } from '@/src/shared/ui/common';
import { ProductSearchBox } from '../product-search-box/product-search-box';
import s from './search-modal-content.module.scss';

export function SearchModalContent({ onClose }: { onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Modal
      onClose={onClose}
      showCloseButton={false}
      initialFocusRef={inputRef}
      className={s.searchModal}
      bodyClassName={s.searchBody}
      aria-label='Поиск по каталогу'
    >
      <div className={s.wrapper}>
        <Container>
          <ProductSearchBox
            variant='desktop'
            inputRef={inputRef}
            onNavigate={onClose}
            onClose={onClose}
          />
        </Container>
      </div>
    </Modal>
  );
}

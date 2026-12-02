'use client';

import { useOpenSearchModal } from '@/src/features/product-search/model/actions';
import { Button } from '@/src/shared/ui/client';
import { Icon } from '@/src/shared/ui/common';
import s from './search-trigger.module.scss';

export const SearchTrigger = () => {
  const openModal = useOpenSearchModal();

  return (
    <Button
      className={s.trigger}
      onClick={openModal}
    >
      <Icon name='Search' />
      <span>Поиск</span>
    </Button>
  );
};

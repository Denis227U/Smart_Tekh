import { Loader } from '@/src/shared/ui/common';
import s from './product-search-status.module.scss';

export const ProductSearchStatus = () => {
  return (
    <div className={s.status}>
      <Loader
        color='main'
        size='sm'
      />

      <span
        className={s.text}
        aria-hidden='true'
      >
        Поиск...
      </span>
    </div>
  );
};

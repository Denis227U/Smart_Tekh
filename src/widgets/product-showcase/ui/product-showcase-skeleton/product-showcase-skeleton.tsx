import { Loader } from '@/src/shared/ui/common';
import s from './product-showcase-skeleton.module.scss';

export const ProductShowcaseSkeleton = () => {
  return (
    <div className={s.wrapper}>
      <Loader
        color='dark'
        size='lg'
      />
    </div>
  );
};

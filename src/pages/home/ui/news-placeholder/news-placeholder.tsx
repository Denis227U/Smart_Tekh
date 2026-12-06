import { ShowcaseBlock } from '@/src/shared/ui/common';
import s from './news-placeholder.module.scss';

export const NewsPlaceholer = () => {
  return (
    <ShowcaseBlock
      title='Новости'
      viewAllHref='#'
      viewAllLabel='Читать все'
    >
      <div className={s.newsGrid}>
        <div className={s.newsStub}>News card 1 (в разработке)</div>
        <div className={s.newsStub}>News card 2 (в разработке)</div>
      </div>
    </ShowcaseBlock>
  );
};

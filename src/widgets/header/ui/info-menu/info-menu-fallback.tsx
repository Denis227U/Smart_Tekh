import type { BaseMenuItem } from '../../model/types';
import s from './info-menu.module.scss';

export const InfoMenuFallback = ({
  items,
  variant = 'horizontal',
  device = 'desktop',
}: {
  items: BaseMenuItem[];
  variant?: 'horizontal' | 'vertical';
  device?: 'desktop' | 'mobile';
}) => {
  return (
    <nav
      className={s.menu}
      data-variant={variant}
      data-device={device}
      aria-label='Меню с информацией для клиентов'
      aria-busy='true'
    >
      <ul className={s.list}>
        {items.map(({ label }) => (
          <li
            className={s.item}
            key={label}
          >
            <span className={s.link}>{label}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
};

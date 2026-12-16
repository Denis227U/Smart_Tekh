import { ROUTES } from '@/src/shared/routes';
import { PanelButton } from './types';

export const PANEL_BUTTONS: PanelButton[] = [
  { title: 'Главная', iconName: 'Home', href: ROUTES.MAIN },
  { title: 'Каталог', iconName: 'Catalog', triggerId: 'catalog' },
  { title: 'Корзина', iconName: 'Cart', href: ROUTES.CHECKOUT() },
  { title: 'Поиск', iconName: 'Search', triggerId: 'search' },
  { title: 'Ещё', iconName: 'More', triggerId: 'more' },
];

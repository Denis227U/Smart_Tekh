export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Для клиента',
    links: [
      { label: 'Как купить', href: '/how-to-buy' },
      { label: 'Доставка и оплата', href: '/delivery' },
      { label: 'Кредит', href: '/credit' },
      { label: 'Политика конфиденциальности', href: '/privacy' },
      { label: 'Вопросы и ответы (F.A.Q.)', href: '/faq' },
      { label: 'Сервис и гарантия', href: '/warranty' },
    ],
  },
  {
    title: 'О магазине',
    links: [
      { label: 'Отзывы', href: '/reviews' },
      { label: 'Наши преимущества', href: '/advantages' },
      { label: 'История компании', href: '/history' },
      { label: 'Сотрудничество', href: '/cooperation' },
      { label: 'Партнёрская программа', href: '/affiliate' },
      { label: 'Вакансии', href: '/vacancies' },
    ],
  },
  {
    title: 'Сотрудничество',
    links: [
      { label: 'Оптом', href: '/wholesale' },
      { label: 'Дропшиппинг', href: '/dropshipping' },
    ],
  },
];

export interface SocialLinkItem {
  id: 'Telegram' | 'Vk' | 'YandexZen' | 'Youtube';
  name: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'Telegram', name: 'Telegram', href: 'https://t.me' },
  { id: 'Vk', name: 'ВКонтакте', href: 'https://vk.com' },
  { id: 'YandexZen', name: 'Яндекс Дзен', href: 'https://dzen.ru' },
  { id: 'Youtube', name: 'YouTube', href: 'https://youtube.com' },
];

export const DEVELOPER_INFO = {
  name: 'Denis227U',
  url: 'https://github.com/Denis227U/Smart_Tekh',
} as const;

export const CURRENT_YEAR = 2026;

import { NotFoundPage } from '@/src/pages/not-found';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Страница не найдена | SmartТехника',
};

export default function NotFound() {
  return <NotFoundPage />;
}

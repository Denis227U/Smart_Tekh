import { ROUTES } from '@/src/shared/routes';
import { BreadcrumbItem } from '@/src/shared/ui/common';

export const createBreadcrumbs = (
  items: BreadcrumbItem[],
): BreadcrumbItem[] => [{ label: 'Главная', href: ROUTES.MAIN }, ...items];

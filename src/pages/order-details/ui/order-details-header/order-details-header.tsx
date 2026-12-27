import { notFound, redirect } from 'next/navigation';
import { PageHeader } from '@/src/widgets/page-header';
import { formatOrderNumber } from '@/src/entities/order';
import { getOrderById } from '@/src/entities/order/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { createBreadcrumbs } from '@/src/shared/lib';
import { ROUTES } from '@/src/shared/routes';
import { BreadcrumbItem } from '@/src/shared/ui/common';

export const OrderDetailsHeader = async ({ orderId }: { orderId: string }) => {
  const user = await getCurrentUser();

  if (!user) {
    redirect(ROUTES.MAIN);
  }

  const order = await getOrderById(orderId, user.id);

  if (!order) {
    notFound();
  }

  const shortOrderId = formatOrderNumber(orderId);
  const breadcrumbs: BreadcrumbItem[] = [{ label: `Заказ № ${shortOrderId}` }];

  return <PageHeader breadcrumbs={createBreadcrumbs(breadcrumbs)} />;
};

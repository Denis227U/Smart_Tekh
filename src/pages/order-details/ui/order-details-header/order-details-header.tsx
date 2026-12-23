import { PageHeader } from '@/src/widgets/page-header';
import { formatOrderNumber } from '@/src/entities/order';
import { getCurrentUser } from '@/src/entities/user/server';
import { createBreadcrumbs } from '@/src/shared/lib';
import { BreadcrumbItem } from '@/src/shared/ui/common';

export const OrderDetailsHeader = async ({ orderId }: { orderId?: string }) => {
  const user = await getCurrentUser();

  if (!user || !orderId) {
    return null;
  }

  const shortOrderId = formatOrderNumber(orderId);
  const breadcrumbs: BreadcrumbItem[] = [{ label: `Заказ № ${shortOrderId}` }];

  return <PageHeader breadcrumbs={createBreadcrumbs(breadcrumbs)} />;
};

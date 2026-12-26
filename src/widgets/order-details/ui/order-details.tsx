import { notFound, redirect } from 'next/navigation';
import { Suspense } from 'react';
import { formatOrderNumber, mapOrderToPreviews } from '@/src/entities/order';
import { getOrderById } from '@/src/entities/order/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { formatToLongDate } from '@/src/shared/lib';
import { ROUTES } from '@/src/shared/routes';
import { OrderDetailsContent } from './order-details-content/order-details-content';
import { OrderDetailsSkeleton } from './order-details-skeleton/order-details-skeleton';

const OrderDetailsAsync = async ({
  orderId,
  isJustCreated,
}: {
  orderId: string;
  isJustCreated: boolean;
}) => {
  const user = await getCurrentUser();

  if (!user) {
    redirect(ROUTES.MAIN);
  }

  const order = await getOrderById(orderId, user.id);

  if (!order) {
    notFound();
  }

  const { delivery, payment, recipient } = mapOrderToPreviews(order);
  const shortOrderId = formatOrderNumber(orderId);

  return (
    <OrderDetailsContent
      orderId={shortOrderId}
      orderCreatedAt={formatToLongDate(order.createdAt)}
      orderStatus={order.status}
      orderItems={order.items}
      itemsTotal={Number(order.itemsTotal)}
      deliveryCost={Number(order.deliveryCost)}
      orderTotal={Number(order.total)}
      recipientEmail={recipient.recipientEmail}
      delivery={delivery}
      payment={payment}
      recipient={recipient}
      isJustCreated={isJustCreated}
    />
  );
};

export const OrderDetails = ({
  orderId,
  created,
}: {
  orderId: string;
  created: string | undefined;
}) => {
  return (
    <Suspense fallback={<OrderDetailsSkeleton />}>
      <OrderDetailsAsync
        orderId={orderId}
        isJustCreated={created === 'true'}
      />
    </Suspense>
  );
};

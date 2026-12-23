import {
  OrderDetails,
  OrderDetailsSkeleton,
} from '@/src/widgets/order-details';
import { PageHeader } from '@/src/widgets/page-header';
import { createBreadcrumbs } from '@/src/shared/lib';
import { Container, RoutePropsResolver } from '@/src/shared/ui/common';
import { OrderDetailsHeader } from '../order-details-header/order-details-header';

export const OrderDetailsPage = ({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ created: string | undefined }>;
}) => {
  return (
    <>
      <Container>
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={
            <PageHeader breadcrumbs={createBreadcrumbs([{ label: '...' }])} />
          }
        >
          {({ params: { orderId } }) => (
            <OrderDetailsHeader orderId={orderId} />
          )}
        </RoutePropsResolver>
      </Container>

      <Container>
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={<OrderDetailsSkeleton />}
        >
          {({ params: { orderId }, searchParams: { created } }) => (
            <OrderDetails
              orderId={orderId}
              created={created}
            />
          )}
        </RoutePropsResolver>
      </Container>
    </>
  );
};

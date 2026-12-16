import { HeadingSkeleton, Skeleton } from '@/src/shared/ui/common';
import { OrderSummarySkeleton } from '../order-summary/order-summary-skeleton';
import { CartItemsSkeleton } from '../steps/cart-items-step/cart-items-skeleton';
import wizardStyles from './checkout-wizard.module.scss';
import stepStyles from '../step-card/step-card.module.scss';

const LOCKED_STEPS_WIDTHS = [260, 220, 180];

export const CheckoutWizardSkeleton = () => {
  return (
    <div
      className={wizardStyles.wrapper}
      aria-busy='true'
    >
      <div className={wizardStyles.steps}>
        {/* Step 1: Active (Ваш заказ) */}
        <div className={stepStyles.stepWrapper}>
          <div className={stepStyles.step}>
            <HeadingSkeleton
              variant='h3'
              width={165}
            />

            <CartItemsSkeleton />
          </div>

          <Skeleton
            className={stepStyles.nextBtn}
            height='var(--size-button)'
          />
        </div>

        {/* Steps 2-4: Locked */}
        {LOCKED_STEPS_WIDTHS.map((width, index) => (
          <div
            key={index}
            className={stepStyles.step}
          >
            <HeadingSkeleton
              variant='h3'
              width={width}
            />
          </div>
        ))}
      </div>

      <aside className={wizardStyles.aside}>
        <OrderSummarySkeleton className={wizardStyles.summary} />
      </aside>
    </div>
  );
};

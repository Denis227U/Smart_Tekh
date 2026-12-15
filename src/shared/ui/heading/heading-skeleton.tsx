import { cn } from '@/src/shared/lib';
import { Skeleton, SkeletonVariant } from '@/src/shared/ui/common';
import s from './heading-skeleton.module.scss';
import headingStyles from './heading.module.scss';

type HeadingVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export const HeadingSkeleton = ({
  variant = 'h2',
  skeletonVariant = 'default',
  lines = 1,
  width = '100%',
  lastLineWidth = '60%',
  className,
}: {
  variant?: HeadingVariant;
  skeletonVariant?: SkeletonVariant;
  lines?: number;
  width?: string | number;
  lastLineWidth?: string | number;
  className?: string;
}) => {
  return (
    <div
      className={cn(headingStyles.heading, s.wrapper, className)}
      data-variant={variant}
      aria-hidden='true'
    >
      {Array.from({ length: lines }).map((_, index) => {
        const isLastLine = lines > 1 && index === lines - 1;

        return (
          <span
            key={index}
            className={s.line}
          >
            <span
              className={s.strut}
              aria-hidden='true'
            >
              &#8203;
            </span>
            <Skeleton
              variant={skeletonVariant}
              className={s.bar}
              width={isLastLine ? lastLineWidth : width}
            />
          </span>
        );
      })}
    </div>
  );
};

import { PropsWithChildren } from 'react';
import { cn } from '@/src/shared/lib';
import { Heading, Skeleton } from '@/src/shared/ui/common';
import s from './showcase-block.module.scss';

export const ShowcaseBlockSkeleton = ({
  title,
  showStaticViewAll = false,
  viewAllLabel = 'Все товары',
  titleTag = 'h2',
  hideViewAll = false,
  titleWidth = 240,
  className,
  headerClassName,
  children,
}: PropsWithChildren<{
  title?: string;
  showStaticViewAll?: boolean;
  viewAllLabel?: string;
  titleTag?: 'h1' | 'h2' | 'h3' | 'h4';
  hideViewAll?: boolean;
  titleWidth?: number | string;
  className?: string;
  headerClassName?: string;
  children: React.ReactNode;
}>) => {
  return (
    <div
      className={cn(s.wrapper, className)}
      aria-busy='true'
    >
      <header className={cn(s.header, headerClassName)}>
        {title ? (
          <Heading
            tag={titleTag}
            variant='h2'
          >
            {title}
          </Heading>
        ) : (
          <Skeleton
            width={titleWidth}
            height={36}
          />
        )}

        {!hideViewAll &&
          (showStaticViewAll ? (
            <span
              className={s.viewAllLink}
              aria-hidden='true'
            >
              <span>{viewAllLabel}</span>
            </span>
          ) : (
            <Skeleton
              width={95}
              height={20}
            />
          ))}
      </header>

      {children}
    </div>
  );
};

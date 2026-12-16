import Link from 'next/link';
import { cn } from '@/src/shared/lib';
import { Heading, Icon } from '@/src/shared/ui/common';
import s from './showcase-block.module.scss';

export const ShowcaseBlock = ({
  title,
  viewAllHref,
  viewAllLabel = 'Все товары',
  titleTag = 'h2',
  className,
  headerClassName,
  children,
}: {
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  titleTag?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  headerClassName?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={cn(s.wrapper, className)}>
      <header className={cn(s.header, headerClassName)}>
        <Heading
          tag={titleTag}
          variant='h2'
          className={s.title}
        >
          {title}
        </Heading>

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className={s.viewAllLink}
          >
            <span>{viewAllLabel}</span>
            <Icon
              name='ArrowRight'
              className={s.viewAllIcon}
            />
          </Link>
        )}
      </header>

      {children}
    </div>
  );
};

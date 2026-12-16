import { CSSProperties } from 'react';
import { cn } from '@/src/shared/lib';
import type { SkeletonRadius, SkeletonVariant } from './types';
import s from './skeleton.module.scss';

export const Skeleton = ({
  width,
  height,
  radius = 'xs',
  variant = 'default',
  className,
  style,
}: {
  width?: string | number;
  height?: string | number;
  radius?: SkeletonRadius;
  variant?: SkeletonVariant;
  className?: string;
  style?: CSSProperties;
}) => {
  const inlineStyles: CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    ...style,
  };

  return (
    <span
      className={cn(s.skeleton, className)}
      data-radius={radius}
      data-variant={variant}
      style={inlineStyles}
      aria-hidden='true'
    />
  );
};

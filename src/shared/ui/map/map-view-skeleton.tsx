import { Skeleton, SkeletonRadius } from '@/src/shared/ui/common';

export const MapViewSkeleton = ({
  radius = 'lg',
  className,
}: {
  radius?: SkeletonRadius;
  className?: string;
}) => {
  return (
    <Skeleton
      width='100%'
      height='100%'
      radius={radius}
      className={className}
    />
  );
};

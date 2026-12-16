'use client';

import dynamic from 'next/dynamic';
import { MapViewSkeleton } from './map-view-skeleton';

export const MapView = dynamic(
  () => import('./map-view').then((mod) => mod.MapView),
  {
    ssr: false,
    loading: () => <MapViewSkeleton radius='none' />,
  },
);

export { MapMarker } from './map-marker';
export { MapViewSkeleton };

'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import noPhotoSrc from '@/src/shared/assets/no-photo.png';

type SrcType = ImageProps['src'];

interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src: string | null | undefined;
}

export const SafeImage = ({ src, alt, ...props }: SafeImageProps) => {
  const targetSrc = src || noPhotoSrc;

  const [imgSrc, setImgSrc] = useState<SrcType>(targetSrc);
  const [prevSrc, setPrevSrc] = useState<SrcType>(targetSrc);

  if (targetSrc !== prevSrc) {
    setPrevSrc(targetSrc);
    setImgSrc(targetSrc);
  }

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(noPhotoSrc)}
      onLoad={(event) => {
        const img = event.currentTarget;
        if (img.naturalWidth <= 1 || img.naturalHeight <= 1) {
          setImgSrc(noPhotoSrc);
        }
      }}
    />
  );
};

'use client';

import { PromoBanner, type PromoBannerDto } from '@/src/entities/promo-banner';
import {
  Carousel,
  CarouselA11y,
  CarouselAutoplay,
  CarouselEffectFade,
  CarouselKeyboard,
  CarouselPagination,
} from '@/src/shared/ui/carousel';
import s from './hero-carousel-content.module.scss';
import '@/src/shared/ui/carousel/styles/pagination.scss';
import '@/src/shared/ui/carousel/styles/fade-effect.scss';

export const HeroCarouselContent = ({
  banners,
}: {
  banners: PromoBannerDto[];
}) => {
  if (!banners.length) return null;

  return (
    <Carousel
      className={s.heroCarousel}
      modules={[
        CarouselPagination,
        CarouselAutoplay,
        CarouselEffectFade,
        CarouselA11y,
        CarouselKeyboard,
      ]}
      speed={500}
      slidesPerView={1}
      loop={banners.length > 1}
      effect='fade'
      fadeEffect={{ crossFade: true }}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      spaceBetween={10}
      keyboard={{ enabled: true, onlyInViewport: true }}
      paginationClassName={s.pagination}
      pagination={{
        el: `.${s.pagination}`,
        bulletClass: `${s.paginationItem}`,
        bulletActiveClass: `${s.paginationItemActive}`,
        renderBullet: (index, className) => {
          return `<li data-index="${index}" class="${className}"></li>`;
        },
      }}
    >
      {banners.map((banner, index) => (
        <Carousel.Slide
          key={banner.id}
          className={s.slide}
        >
          <PromoBanner
            promoBanner={banner}
            priority={index === 0}
            className={s.banner}
          />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
};

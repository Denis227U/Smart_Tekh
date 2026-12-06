import { HeroCarousel } from '@/src/widgets/hero-carousel';
import {
  BestSellersShowcase,
  NewArrivalsShowcase,
  RandomCategoryShowcase,
} from '@/src/widgets/product-showcase';
import { cn } from '@/src/shared/lib';
import { Container } from '@/src/shared/ui/common';
import s from './home-page.module.scss';

export const HomePage = () => {
  return (
    <>
      <Container
        tag='section'
        className={cn(s.section, s.hero)}
      >
        <div
          className={s.catalogSpacer}
          aria-hidden='true'
        />
        <HeroCarousel />
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <BestSellersShowcase />
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <NewArrivalsShowcase />
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem
          est expedita perspiciatis, unde, mollitia inventore numquam accusamus
          porro impedit voluptas delectus earum repudiandae consequatur aperiam.
          Unde possimus sunt veritatis cum officia molestias est pariatur.
        </p>
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <RandomCategoryShowcase slot={0} />
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <RandomCategoryShowcase slot={1} />
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem
          est expedita perspiciatis, unde, mollitia inventore numquam accusamus
          porro impedit voluptas delectus earum repudiandae consequatur aperiam.
          Unde possimus sunt veritatis cum officia molestias est pariatur.
        </p>
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <RandomCategoryShowcase slot={2} />
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem
          est expedita perspiciatis, unde, mollitia inventore numquam accusamus
          porro impedit voluptas delectus earum repudiandae consequatur aperiam.
          Unde possimus sunt veritatis cum officia molestias est pariatur.
        </p>
      </Container>
    </>
  );
};

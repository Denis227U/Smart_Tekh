import { HeroCarousel } from '@/src/widgets/hero-carousel';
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

      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem est
        expedita perspiciatis, unde, mollitia inventore numquam accusamus porro
        impedit voluptas delectus earum repudiandae consequatur aperiam. Unde
        possimus sunt veritatis cum officia molestias est pariatur. Omnis vel
        perspiciatis sint ipsum illum. Esse quisquam iure reprehenderit error
        magni sit, animi sequi adipisci? Recusandae, similique quae cumque
        asperiores mollitia ducimus quis soluta labore consequuntur adipisci
        quia quos ut. Officiis repudiandae enim natus iste voluptatum porro
        debitis aspernatur, eius dolores, esse laborum itaque eveniet.
        Laboriosam soluta aspernatur maiores quibusdam illum animi, et odit
        laborum earum dolores incidunt assumenda, magnam veniam optio at quidem?
        Veniam id optio rem quasi ut dicta ipsa exercitationem maxime ad
        pariatur rerum est ipsum numquam officiis autem, consectetur voluptate
        reiciendis error alias nulla sequi! In sint similique suscipit, cum
        neque iusto ex vel quia tempora fugit sunt facere iste. Aliquam
        voluptatibus laudantium labore nemo earum pariatur modi totam
        praesentium autem impedit quasi dolorum iste quisquam distinctio quae
        perferendis incidunt, eum eveniet qui corporis placeat maiores!
        Distinctio quidem consectetur blanditiis sed quibusdam repellendus sit
        ratione vel libero enim incidunt culpa numquam quae, dolores
        necessitatibus ex, aut consequatur perspiciatis! Doloremque, delectus.
        Nostrum ex quisquam commodi, earum repellendus neque porro beatae
        adipisci saepe!
      </p>
    </>
  );
};

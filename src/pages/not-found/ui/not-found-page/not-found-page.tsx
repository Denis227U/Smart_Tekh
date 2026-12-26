import { ROUTES } from '@/src/shared/routes';
import { Button } from '@/src/shared/ui/client';
import { Container } from '@/src/shared/ui/common';
import s from './not-found-page.module.scss';

export const NotFoundPage = () => {
  return (
    <Container>
      <section className={s.section}>
        <span className={s.code}>404</span>
        <h1 className={s.title}>Страница не найдена</h1>

        <p className={s.description}>
          Возможно, этот раздел ещё находится в разработке, ссылка устарела или
          страница была удалена.
        </p>

        <Button
          href={ROUTES.MAIN}
          className={s.button}
          variant='main'
        >
          Вернуться на главную
        </Button>
      </section>
    </Container>
  );
};

import { cn } from '@/src/shared/lib';
import { Container } from '@/src/shared/ui/common';
import { FooterBottom } from '../footer-bottom/footer-bottom';
import s from './condensed-footer.module.scss';

export const CondensedFooter = ({ className }: { className?: string }) => {
  return (
    <footer className={cn(s.footer, className)}>
      <Container>
        <FooterBottom />
      </Container>
    </footer>
  );
};

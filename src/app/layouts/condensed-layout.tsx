import { PropsWithChildren } from 'react';
import { CondensedFooter } from '@/src/widgets/footer';
import { CondensedHeader } from '@/src/widgets/header';

export const CondensedLayout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <CondensedHeader />

      <main>{children}</main>

      <CondensedFooter />
    </>
  );
};

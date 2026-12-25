import { PropsWithChildren, ReactNode } from 'react';
import { Footer } from '@/src/widgets/footer';
import { Header } from '@/src/widgets/header';

export const MainLayout = ({
  children,
  catalogDropdown,
}: PropsWithChildren<{
  catalogDropdown: ReactNode;
}>) => {
  return (
    <>
      <Header catalog={catalogDropdown} />

      <main>{children}</main>

      <Footer />
    </>
  );
};

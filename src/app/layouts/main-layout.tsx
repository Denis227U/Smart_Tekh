import { PropsWithChildren, ReactNode } from 'react';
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

      <div style={{ height: '420px', backgroundColor: '#ccc' }}>Footer</div>
    </>
  );
};

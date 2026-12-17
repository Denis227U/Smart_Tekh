import { ReactNode } from 'react';
import { MainLayout } from '@/src/app/layouts';

export default function MainGroupLayout({
  children,
  modal,
  catalogDropdown,
}: Readonly<{
  children: ReactNode;
  modal: ReactNode;
  catalogDropdown: ReactNode;
}>) {
  return (
    <MainLayout catalogDropdown={catalogDropdown}>
      {children}
      {modal}
    </MainLayout>
  );
}

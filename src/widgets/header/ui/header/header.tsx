import { Suspense } from 'react';
import { SearchModal, SearchTrigger } from '@/src/features/product-search';
import { NAVIGATION_ITEMS } from '@/src/shared/config';
import { Logo } from '@/src/shared/ui/common';
import { AuthStatus } from '../auth-status/auth-status';
import { Contacts } from '../contacts/contacts';
import { HeaderLayout } from '../header-layout/header-layout';
import { InfoMenu } from '../info-menu/info-menu';
import { InfoMenuFallback } from '../info-menu/info-menu-fallback';
import { MobilePanel } from '../mobile-panel/mobile-panel';
import { UserActions } from '../user-actions/user-actions';

export const Header = async ({ catalog }: { catalog: React.ReactNode }) => {
  return (
    <>
      <HeaderLayout
        logo={<Logo loading='eager' />}
        contacts={<Contacts />}
        search={<SearchTrigger />}
        userActions={<UserActions />}
        catalog={catalog}
        infoMenu={
          <Suspense fallback={<InfoMenuFallback items={NAVIGATION_ITEMS} />}>
            <InfoMenu items={NAVIGATION_ITEMS} />
          </Suspense>
        }
        authStatus={<AuthStatus />}
      />

      <SearchModal />
      <MobilePanel />
    </>
  );
};

import {
  ContactAddresses,
  ContactPhones,
  ContactShortInfo,
  SHOP_CONTACTS_INFO,
} from '@/src/entities/contact';
import { Container, Logo } from '@/src/shared/ui/common';
import { FOOTER_COLUMNS } from '../../model/constants';
import { FooterBottom } from '../footer-bottom/footer-bottom';
import s from './footer.module.scss';

export const Footer = () => {
  const footerPhones = [...SHOP_CONTACTS_INFO.phoneNumbers].reverse();

  return (
    <footer className={s.footer}>
      <Container>
        <div className={s.top}>
          <div className={s.info}>
            <Logo />

            <ContactShortInfo
              orientation='vertical'
              className={s.contacts}
            >
              <ContactPhones
                phones={footerPhones}
                size='lg'
              />
              <span className={s.workingHours}>
                {SHOP_CONTACTS_INFO.workingHours}
              </span>
            </ContactShortInfo>

            <ContactAddresses
              orientation='vertical'
              addresses={SHOP_CONTACTS_INFO.addresses}
            />
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav
              key={column.title}
              className={s.column}
              aria-label={column.title}
            >
              <h3 className={s.columnTitle}>{column.title}</h3>
              <ul className={s.list}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={s.link}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <FooterBottom withSocials />
      </Container>
    </footer>
  );
};

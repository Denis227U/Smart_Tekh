import { cn } from '@/src/shared/lib';
import { Icon } from '@/src/shared/ui/common';
import {
  CURRENT_YEAR,
  DEVELOPER_INFO,
  SOCIAL_LINKS,
} from '../../model/constants';
import s from './footer-bottom.module.scss';

export const FooterBottom = ({
  withSocials = false,
  className,
}: {
  withSocials?: boolean;
  className?: string;
}) => {
  return (
    <div className={cn(s.bottom, withSocials && s.withBorder, className)}>
      <p className={s.copyright}>
        SmartТехника © {CURRENT_YEAR} Все права защищены
      </p>

      {withSocials && (
        <ul className={s.socials}>
          {SOCIAL_LINKS.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={social.name}
                className={s.socialLink}
              >
                <Icon
                  name={`Social${social.id}`}
                  size={24}
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      <a
        href={DEVELOPER_INFO.url}
        target='_blank'
        rel='noopener noreferrer'
        className={s.developer}
      >
        Разработка: {DEVELOPER_INFO.name}
      </a>
    </div>
  );
};

import { PhoneNumber } from '../../model/types';
import s from './contact-phones.module.scss';

export const ContactPhones = ({
  phones,
  size = 'default',
}: {
  phones: PhoneNumber[];
  size?: 'default' | 'lg';
}) => (
  <>
    {phones.map(({ label, value }) => (
      <a
        href={`tel:${value}`}
        className={s.tel}
        key={label}
        data-size={size}
      >
        {label}
      </a>
    ))}
  </>
);

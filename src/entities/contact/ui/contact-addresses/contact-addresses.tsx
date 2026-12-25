import s from './contact-addresses.module.scss';

export const ContactAddresses = ({
  addresses,
  orientation = 'horizontal',
}: {
  addresses: string[];
  orientation?: 'horizontal' | 'vertical';
}) => (
  <ul
    className={s.list}
    data-orientation={orientation}
  >
    {addresses.map((address) => (
      <li key={address}>{address}</li>
    ))}
  </ul>
);

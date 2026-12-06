import s from './sale-banners-placeholer.module.scss';

export const SaleBannersPlaceholer = () => {
  return (
    <div className={s.bannersGrid}>
      <div className={s.bannerStub}>Sale-banner 1 (в разработке)</div>
      <div className={s.bannerStub}>Sale-banner 2 (в разработке)</div>
    </div>
  );
};

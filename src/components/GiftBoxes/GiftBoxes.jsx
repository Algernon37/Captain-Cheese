import { useTranslation } from 'react-i18next';
import style from './style/giftboxes.module.sass';

// Gift boxes section: text on the left, photo on the right (under the text on phones).
const GiftBoxes = () => {
  const { t } = useTranslation();

  return (
    <section className={style.giftBlock} id="GiftBoxes">
      <div className={style.textBox}>
        <h1 className={style.giftTitle}>{t('giftBoxes.title')}</h1>
        <p className={style.giftText}>{t('giftBoxes.text')}</p>
      </div>

      <img
        src="/images/gift-box.webp"
        alt={t('giftBoxes.photoAlt')}
        width={1200}
        height={1200}
        loading="lazy"
        draggable="false"
        className={style.photo}
      />
    </section>
  );
};

export default GiftBoxes;

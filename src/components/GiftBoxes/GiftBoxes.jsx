import { useTranslation } from 'react-i18next';
import style from './style/giftboxes.module.sass';

// Gift boxes section: text on the left, round logo stamp on the right.
const GiftBoxes = () => {
  const { t } = useTranslation();

  return (
    <section className={style.giftBlock} id="GiftBoxes">
      <div className={style.textBox}>
        <h1 className={style.giftTitle}>{t('giftBoxes.title')}</h1>
        <p className={style.giftText}>{t('giftBoxes.text')}</p>
      </div>

      {/* The logo file is white; it is used as a stencil and filled with the theme accent colour */}
      <div className={style.logo} role="img" aria-label="Captain Cheese" />
    </section>
  );
};

export default GiftBoxes;

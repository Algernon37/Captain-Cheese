import { useRef, useState } from 'react';
import style from './style/guarantees.module.sass';
import { useTranslation } from 'react-i18next';

// Points shown before "Show more"
const INITIAL_POINTS = 3;

const Guarantees = () => {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const buttonRef = useRef(null);

  const toggle = () => {
    setShowAll(!showAll);
    // Closing makes the page shorter, so keep the button in view
    if (showAll) {
      requestAnimationFrame(() =>
        buttonRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
      );
    }
  };

  const items = Array.from({ length: 7 }, (_, i) => {
    const n = i + 1;
    return {
      title: t(`guarantees.point${n}title`),
      text: t(`guarantees.point${n}`),
      key: `point${n}`,
    };
  });

  return (
    <section className={style.guaranteesBlock} id="Guarantees">
      <h1 className={style.guaranteesTitle}>{t('guarantees.title')}</h1>
      
      <p className={style.guaranteesSubtitle}>{t('guarantees.intro')}</p>

      <ol className={style.guaranteesPoints} id="ethics-points">
        {(showAll ? items : items.slice(0, INITIAL_POINTS)).map(({ key, title, text }) => (
          <li className={style.point} key={key}>
            <h3 className={style.pointTitle}>{title}</h3>
            <p className={style.pointText}>{text}</p>
          </li>
        ))}
      </ol>

      <div className={style.bottomRow}>
        <button
          type="button"
          ref={buttonRef}
          className={style.moreButton}
          onClick={toggle}
          aria-expanded={showAll}
          aria-controls="ethics-points"
        >
          {t(showAll ? 'gallery.showLess' : 'gallery.showMore')}
          <span className={`${style.moreIcon} ${showAll ? style.open : ''}`} />
        </button>

        {/* Round Captain Cheese stamp, bottom-right of the section */}
        <div className={style.stamp} role="img" aria-label="Captain Cheese" />
      </div>
    </section>
  );
};

export default Guarantees;

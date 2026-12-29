import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import style from './style/filteredlist.module.sass';
import ModalCheeseWindow from '../ModalCheeseWindow/ModalCheeseWindow';
import onEnterOrSpace from '../../utils/onEnterOrSpace';
import localized from '../../utils/localized';
import cheeseData from '../../json/cheeses.json';


// Desktop shows every product; tablet and phone start with this many
const INITIAL_COUNT = 6;
const DESKTOP_QUERY = '(min-width: 1025px)';

// Cheese photos are named "1-...", confiture photos "3-..."
const CHEESE_PREFIX = '1-';

const images = import.meta.glob('../../assets/all/*', { eager: true, as: 'url' });

const FilteredList = ({ prefix }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const getFileName = (imageField) => (imageField || '').split('/').pop() || '';

  const resolveImageSrc = (imageField) => {
    const file = getFileName(imageField);               
    const key  = `../../assets/all/${file}`;            
    return images[key] || '';
  };

  const filteredCheeses = useMemo(
    () => cheeseData.filter((c) => getFileName(c.image).startsWith(prefix)),
    [prefix]
  );

  const [showAll, setShowAll] = useState(false);
  const [selectedCheese, setSelectedCheese] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setIsDesktop(desktop.matches);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  const closeModal = () => setSelectedCheese(null);

  const visibleImages =
    isDesktop || showAll ? filteredCheeses : filteredCheeses.slice(0, INITIAL_COUNT);

  return (
    <div className={`${style.imageGallery} pt-0 pr-0 pb-[30px] pl-0`}>
      <div className={style.imageGrid}>
        {visibleImages.map((cheese, index) => {
          const src = resolveImageSrc(cheese.image);
          const alt = localized(cheese, 'title', lang);

          const openProduct = () =>
            setSelectedCheese({
              ...cheese,
              image: src,
              title: alt,
              description: localized(cheese, 'description', lang),
            });

          return (
            <div
              className={style.card}
              key={`${cheese.name || getFileName(cheese.image)}-${index}`}
            >
              <img
                src={src}
                alt={alt}
                className={style.galleryImage}
                draggable="false"
                role="button"
                tabIndex={0}
                onClick={openProduct}
                onKeyDown={onEnterOrSpace(openProduct)}
                onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
              />
              {/* Cheeses only: the jars already show their name on the label */}
              {prefix === CHEESE_PREFIX && (
                <span className={style.cardTitle} aria-hidden="true">{alt}</span>
              )}
            </div>
          );
        })}
      </div>

      {visibleImages.length < filteredCheeses.length && (
        <button className={style.showMoreButton} onClick={() => setShowAll(true)}>
          {t('gallery.showMore')}
          <span className={style.moreIcon} />
        </button>
      )}

      {selectedCheese && (
        <ModalCheeseWindow
          closeModal={closeModal}
          selectedCheese={selectedCheese}
        />
      )}
    </div>
  );
};

export default FilteredList;


   
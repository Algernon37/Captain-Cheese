import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import style from './style/portfolioblock.module.sass';
import AllGallery from '../filtersComponents/AllGallery';
import FirstFilter from '../filtersComponents/FirstFilter';
import ThirdFilter from '../filtersComponents/ThirdFilter';

const PortfolioBlock = () => {
  const { t } = useTranslation();

  const [selectedCategory, setSelectedCategory] = useState('all');

  const renderComponent = () => {
    switch (selectedCategory) {
      case 'all':
        return <AllGallery />;
      case 'cheese':
        return <FirstFilter />;
      case 'jam':
        return <ThirdFilter />;
      default:
        return <AllGallery />;
    }
  };

  return (
    <div className={style.portfolioBlock} id="Assortment">
      <div className={style.firstBlock}>
        <h1 className={style.mainTitle}>{t('portfolio.title')}</h1>

        {/* <div className={`absolute ml-[-660px] ${style.hideInDark}`}>
          <p className={style.gradiantPartOne}></p>
          <p className={style.titleBorder}>{t('portfolio.title').slice(0, 6)}</p>
        </div>
        <div className={`absolute ml-[660px] ${style.hideInDark}`}>
          <p className={style.gradiantPartTwo}></p>
          <p className={style.titleBorder}>{t('portfolio.title').slice(6)}</p>
        </div> */}
      </div>

      <div className={style.blockSubTitle}>
        <h3 className={style.subTitle}>{t('portfolio.subtitle')}</h3>
      </div>

      <div className={style.subCategory}>
        <p
          className={`${style.tag} ${selectedCategory === 'all' ? style.selected : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          {t('portfolio.tags.all')}
        </p>
        <p
          className={`${style.tag} ${selectedCategory === 'cheese' ? style.selected : ''}`}
          onClick={() => setSelectedCategory('cheese')}
        >
          {t('portfolio.tags.cheese')}
        </p>
        <p
          className={`${style.tag} ${selectedCategory === 'jam' ? style.selected : ''}`}
          onClick={() => setSelectedCategory('jam')}
        >
          {t('portfolio.tags.jam')}
        </p>
      </div>

      <div className={`mx-[-5vw] ${style.content}`}>
        {renderComponent()}
      </div>
    </div>
  );
};

export default PortfolioBlock;

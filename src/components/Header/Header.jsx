import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Button from './Button/Button';
import { useThemeContext } from '../../hooks/ThemeContext/ThemeContext';
import LanguageMenu from './LanguageMenu/LanguageMenu';
import style from './style/header.module.sass';

const Header = () => {
  const { theme, toggleTheme } = useThemeContext();
  const [isFixed, setIsFixed] = useState(false);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  const { t } = useTranslation();

  const toggleBurger = () => setIsBurgerOpen(prev => !prev);

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 500); // при необходимости уменьши порог
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1460 && isBurgerOpen) setIsBurgerOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isBurgerOpen]);

  return (
    <header>
      <div className={`${style.headerBlock} ${isFixed ? style.fixed : ''}`}>
        <div
          className={`${style.burgerIcon} ${theme === 'dark' ? style.dark : style.light}`}
          onClick={toggleBurger}
        />
        <div className={style.menu}>
          <a href="#About">{t('menu.about')}</a>
          <a href="#Assortment">{t('menu.assortment')}</a>
          {/* <a href="#Reviews">{t('menu.reviews')}</a> */}
          <a href="#Guarantees">{t('menu.guarantees')}</a>
          <a href="#FAQ">{t('menu.faq')}</a>
          <a href="#Contacts">{t('menu.contacts')}</a>
        </div>

        {isBurgerOpen && (
          <>
            <div className={style.overlay} onClick={toggleBurger} />
            <div className={style.burgerMenu}>
              <a onClick={toggleBurger} href="#About">{t('menu.about')}</a>
              <a onClick={toggleBurger} href="#Assortment">{t('menu.assortment')}</a>
              {/* <a onClick={toggleBurger} href="#Reviews">{t('menu.reviews')}</a> */}
              <a onClick={toggleBurger} href="#Guarantees">{t('menu.guarantees')}</a>
              <a onClick={toggleBurger} href="#FAQ">{t('menu.faq')}</a>
              <a onClick={toggleBurger} href="#Contacts">{t('menu.contacts')}</a>

              <div className={style.menuActions}>
                <Button inMenu />
                <div className={style.menuActionsRow}>
                  <div className={style.switch} onClick={toggleTheme}>
                    <div
                      className={`${style.theme} ${theme === 'light' ? style.light : style.dark}`}
                    />
                  </div>
                  <LanguageMenu openUp />
                </div>
              </div>
            </div>
          </>
        )}

        <div className={style.headerButtons}>
          <Button />
          <div className={style.switch} onClick={toggleTheme}>
            <div
              className={`${style.theme} ${theme === 'light' ? style.light : style.dark}`}
            />
          </div>
          <LanguageMenu />
        </div>
      </div>
      {isFixed && <div style={{ height: '8vh' }} />}
    </header>
  );
};

export default Header;

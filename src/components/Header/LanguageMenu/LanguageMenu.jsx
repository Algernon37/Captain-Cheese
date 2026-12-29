import { useEffect, useRef, useState } from 'react';
import { useLanguageContext } from '../../../hooks/LanguageContext/LanguageContext';
import style from './style/languagemenu.module.sass';

const LANGUAGES = [
  { code: 'ka', short: 'ქა', name: 'ქართული' },
  { code: 'ru', short: 'Ру', name: 'Русский' },
  { code: 'en', short: 'En', name: 'English' },
];

// openUp: the list opens above the button (used at the bottom of the phone menu)
const LanguageMenu = ({ openUp = false }) => {
  const { language, changeLanguage } = useLanguageContext();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const current = LANGUAGES.find(({ code }) => code === language) || LANGUAGES[1];

  // A click anywhere else or Escape closes the list
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e) => {
      if (!menuRef.current.contains(e.target)) setIsOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const choose = (code) => {
    changeLanguage(code);
    setIsOpen(false);
    buttonRef.current.focus();
  };

  return (
    <div className={style.languageMenu} ref={menuRef}>
      <button
        type="button"
        ref={buttonRef}
        className={style.current}
        aria-label={`Language: ${current.name}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className={style.code}>{current.short}</span>
        <span className={`${style.arrow} ${isOpen ? style.arrowOpen : ''}`} />
      </button>

      {isOpen && (
        <ul className={`${style.list} ${openUp ? style.listUp : ''}`}>
          {LANGUAGES.map(({ code, name }) => (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-current={code === language ? 'true' : undefined}
                className={`${style.option} ${code === language ? style.selected : ''}`}
                onClick={() => choose(code)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageMenu;

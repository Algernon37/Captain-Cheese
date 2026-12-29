import { useEffect, useId, useRef } from 'react';
import style from './style/modalcheesewindow.module.sass';
import { useTranslation } from 'react-i18next';

const ModalCheeseWindow = ({ closeModal, selectedCheese }) => {
  const { t } = useTranslation();
  const titleId = useId();
  const dialogRef = useRef(null);

  // Focus moves into the popup and goes back to the product when it closes.
  // The page behind doesn't scroll meanwhile.
  useEffect(() => {
    const openedFrom = document.activeElement;
    const openedByKeyboard =
      openedFrom.matches(':focus-visible') && !('quietFocus' in openedFrom.dataset);
    const page = document.documentElement;
    dialogRef.current.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden'; // on body, so full-width blocks keep their width
    page.style.scrollbarGutter = 'stable'; // keeps the page from shifting sideways

    return () => {
      document.body.style.overflow = '';
      page.style.scrollbarGutter = '';
      // Opened with a mouse or finger: no outline on the product (see index.css)
      if (!openedByKeyboard) {
        openedFrom.dataset.quietFocus = '';
        openedFrom.addEventListener('blur', () => delete openedFrom.dataset.quietFocus, { once: true });
      }
      openedFrom.focus({ preventScroll: true });
    };
  }, []);

  // Escape closes; Tab goes round inside the popup
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key !== 'Tab') return;

      const items = [...dialogRef.current.querySelectorAll('button, a[href]')];
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const outside = !items.includes(current);

      if (e.shiftKey && (outside || current === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (outside || current === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closeModal]);

  return (
    <div className={style.modalWindowImage} onClick={closeModal}>
      {/* Wrapper lets clicks through, so clicking beside the photo/card closes the popup */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex flex-col items-center justify-center w-full outline-none"
      >
        <img
          src={selectedCheese.image}
          alt={selectedCheese.title}
          className={style.modalImage}
          draggable="false"
          onClick={(e) => e.stopPropagation()}
        />
        <div className={style.cheseInfo} onClick={(e) => e.stopPropagation()}>
          <button
            onClick={closeModal}
            className={style.modelCloseButton}
            aria-label={t('modal.close')}
          />

          <div className="flex flex-col w-full text-wrap">
            <h2
              id={titleId}
              className={`${style.cheseInfo__price} text-2xl sm:text-3xl md:text-4xl mb-6`}
            >
              {selectedCheese.title}
            </h2>

            <p className="text-base sm:text-lg md:text-xl mb-4 whitespace-pre-line">
              {selectedCheese.description}
            </p>


            <p className="text-base sm:text-lg md:text-xl">{t('modal.contact')}</p>

            <div className="flex gap-4 mt-4">
              <a
                href="https://wa.me/995599226770"
                target="_blank"
                rel="noopener noreferrer"
                className={`${style.socialButton} w-full sm:w-auto`}
              >
                <div className={`${style.social} ${style.whatsapp}`} />
                <p>{t('modal.whatsapp')}</p>
              </a>
              <a
                href="https://t.me/capcheese"
                target="_blank"
                rel="noopener noreferrer"
                className={`${style.socialButton} w-full sm:w-auto`}
              >
                <div className={`${style.social} ${style.telegram}`} />
                <p>{t('modal.telegram')}</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalCheeseWindow;





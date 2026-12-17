import { useState, useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import FAQItem from './FAQItem';
import style from './style/FAQsection.module.sass';
import questions from '../../json/qustions.json';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const { i18n, t } = useTranslation();
  const lang = i18n.language;

  // Desktop: the photo is as tall as the title + question list (all questions closed).
  const contentRef = useRef(null);
  const openRef = useRef(openIndex);
  openRef.current = openIndex;
  const [photoHeight, setPhotoHeight] = useState(null);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const desktop = window.matchMedia('(min-width: 1025px)');
    const update = () => {
      if (!desktop.matches) return setPhotoHeight(null); // tablet/phone: photo sits above, natural size
      // Only measure when no answer is showing (including one still animating closed)
      const answerVisible = el.querySelector(`.${style.answer}`);
      if (openRef.current === null && !answerVisible) setPhotoHeight(el.offsetHeight);
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    desktop.addEventListener('change', update);
    return () => {
      ro.disconnect();
      desktop.removeEventListener('change', update);
    };
  }, []);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={style.faqBlock} id="FAQ">
      <div className={style.faqContent} ref={contentRef}>
        <h1 className={style.faqTitle}>{t('faq.title')}</h1>
        <ul className={style.faqList}>
          {questions.map((q, index) => (
            <FAQItem
              key={index}
              question={lang === 'en' ? q.question_en : q.question_ru}
              answer={lang === 'en' ? q.answer_en : q.answer_ru}
              isOpen={openIndex === index}
              onClick={() => toggle(index)}
            />
          ))}
        </ul>
      </div>

      <div className={style.faqImageBox}>
        <div className={style.imgWrap} style={photoHeight ? { height: photoHeight } : undefined}>
          <img src="/images/faq-side.webp" alt="Cheese illustration" draggable="false" />
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

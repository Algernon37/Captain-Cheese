import style from './style/contact.module.sass';
import { Trans, useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className={style.contactsBlock} id="Contacts">
      <img src="images/BigPictureContacts.webp" alt="cheese farm" />
      <div className={style.contactsBlock__inner}>
        <h1 className={style.mainTitle}>
          {t('contact.title')}
        </h1>
        <p className={style.mainText}>
          <Trans
            i18nKey="contact.text"
            components={{
              blue: <span className="text-[var(--accent)] font-semibold" />,
              br: <br />
            }}
          />
        </p>
        <div className={style.contactsBlock__social}>
          <a href="https://t.me/capcheese" target="_blank" className={`${style.icon} ${style.telegram}`} aria-label="Telegram" />
          <a href="https://www.instagram.com/cap.cheeses" target="_blank" className={`${style.icon} ${style.instagram}`} aria-label="Instagram" />
          <a href="https://wa.me/995599226770" target="_blank" className={`${style.icon} ${style.whatsapp}`} aria-label="WhatsApp" />
          <a href="mailto:pliner.irina.1@gmail.com" target="_blank" className={`${style.icon} ${style.gmail}`} aria-label="Email" />
        </div>
      </div>
    </div>
  );
};

export default Contact;

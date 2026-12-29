import style from './style/button.module.sass';
import { useTranslation } from "react-i18next";

const Button = () => {
  const { t } = useTranslation();
  return (
    <div className={style.orderButton}>
      <span className={style.label}>{t("orderBtn.label")}</span>
      <a
        href="https://wa.me/995599226770"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={`${style.orderIcon} ${style.whatsapp}`}
      />
      <a
        href="https://t.me/capcheese"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        className={`${style.orderIcon} ${style.telegram}`}
      />
    </div>
  )
}

export default Button

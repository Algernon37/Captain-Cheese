
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    return(
        <footer className="h-[80px] text-center text-[14px] border-t border-[var(--divider)] mx-[-5vw] flex items-center justify-center">
            {t('footer.text')}
        </footer>
    )
}

export default Footer;
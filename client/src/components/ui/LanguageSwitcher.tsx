import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <select onChange={(e) => changeLanguage(e.target.value)} defaultValue={i18n.language}>
      <option value="uz">O'zbekcha</option>
      <option value="en">English</option>
      <option value="ru">Русский</option>
      {/* boshqa tillar */}
    </select>
  );
}
export { LanguageSwitcher };
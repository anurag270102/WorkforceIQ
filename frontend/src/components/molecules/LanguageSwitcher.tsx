import { useLanguage } from '../../context/useLanguage';
import { LANGUAGES } from '../../config/language';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      aria-label={t('chooseLanguage')}
      className="inline-flex rounded-lg bg-slate-100 p-1"
      role="group"
    >
      <button
        aria-pressed={language === LANGUAGES.ENGLISH}
        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
          language === LANGUAGES.ENGLISH ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
        }`}
        onClick={() => setLanguage(LANGUAGES.ENGLISH)}
        type="button"
      >
        {t('languageEnglish')}
      </button>
      <button
        aria-pressed={language === LANGUAGES.GUJARATI}
        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
          language === LANGUAGES.GUJARATI ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
        }`}
        onClick={() => setLanguage(LANGUAGES.GUJARATI)}
        type="button"
      >
        {t('languageGujarati')}
      </button>
    </div>
  );
}

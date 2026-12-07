import en from './locales/en.json';
import gu from './locales/gu.json';

export const LANGUAGES = {
  ENGLISH: 'en',
  GUJARATI: 'gu',
} as const;

export const DEFAULT_LANGUAGE = LANGUAGES.ENGLISH;
export const LANGUAGE_STORAGE_KEY = 'workforceiq-language';

export type Language = (typeof LANGUAGES)[keyof typeof LANGUAGES];
export const translations = {
  [LANGUAGES.ENGLISH]: en,
  [LANGUAGES.GUJARATI]: gu,
} as const satisfies Record<Language, typeof en>;

export type TranslationKey = keyof typeof translations.en.ui;

export function isLanguage(value: string | null): value is Language {
  return value === LANGUAGES.ENGLISH || value === LANGUAGES.GUJARATI;
}

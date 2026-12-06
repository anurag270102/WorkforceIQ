import en from './locales/en.json' with { type: 'json' };
import gu from './locales/gu.json' with { type: 'json' };

export const DEFAULT_LANGUAGE = 'en' as const;

export type Language = 'en' | 'gu';

const translations = { en, gu } as const satisfies Record<Language, typeof en>;

type TranslationSection = keyof typeof en;

export type MessageReference = {
  [Section in TranslationSection]: {
    section: Section;
    key: keyof (typeof en)[Section];
  };
}[TranslationSection];

const assertNever = (value: never): never => {
  throw new Error(`Unknown translation reference: ${String(value)}`);
};

export const resolveLanguage = (headerValue?: string): Language => {
  const language = headerValue?.trim().toLowerCase();
  return language === 'gu' ? 'gu' : DEFAULT_LANGUAGE;
};

export const getMessage = (
  language: Language,
  reference: MessageReference,
): string => {
  switch (reference.section) {
    case 'common':
      return translations[language].common[reference.key];
    case 'errors':
      return translations[language].errors[reference.key];
    case 'validation':
      return translations[language].validation[reference.key];
    default:
      return assertNever(reference);
  }
};

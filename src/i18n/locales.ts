export const locales = ['ca', 'es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ca';

import { withBase } from '../config';

export type PageKey = 'home' | 'privacy' | 'support';

/** Localised URL of every page, under the site's base. Catalan is the default locale and has no prefix. */
export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { ca: withBase('/'), es: withBase('/es/'), en: withBase('/en/') },
  privacy: { ca: withBase('/privacitat/'), es: withBase('/es/privacidad/'), en: withBase('/en/privacy/') },
  support: { ca: withBase('/suport/'), es: withBase('/es/soporte/'), en: withBase('/en/support/') },
};

export const localeNames: Record<Locale, string> = { ca: 'Català', es: 'Español', en: 'English' };

/** BCP 47 tags for <html lang>, hreflang and number formatting. */
export const localeTags: Record<Locale, string> = { ca: 'ca-ES', es: 'es-ES', en: 'en' };

export function formatMoney(cents: number, locale: Locale, signed = false): string {
  const text = new Intl.NumberFormat(localeTags[locale], {
    style: 'currency',
    currency: 'EUR',
    signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(cents / 100);
  // Intl uses a hyphen-minus; a real minus sign reads better next to figures.
  return text.replace('-', '−');
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTags[locale], { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}

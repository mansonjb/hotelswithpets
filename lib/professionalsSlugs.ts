import type { Locale } from '@/app/[locale]/dictionaries'
import { SITE_URL } from '@/lib/site'

/**
 * The "Professionals" page uses a localized URL slug per language. This map is
 * the single source of truth, shared by every locale page (for its hreflang
 * alternates), by the Header language switcher (so changing the language lands
 * on the same page in the new language instead of a 404), and by the Footer.
 */
export const PROFESSIONALS_SLUGS: Record<Locale, string> = {
  en: 'professionals',
  fr: 'professionnels',
  es: 'profesionales',
  pt: 'profissionais',
  de: 'fachleute',
  nl: 'voor-professionals',
  it: 'professionisti',
}

const SLUG_SET = new Set<string>(Object.values(PROFESSIONALS_SLUGS))

/** Relative href to the professionals page in the given locale. */
export function professionalsHref(locale: Locale): string {
  return `/${locale}/${PROFESSIONALS_SLUGS[locale] ?? PROFESSIONALS_SLUGS.en}`
}

/** Localized short label for linking to the professionals page (footer, about). */
export const PROFESSIONALS_LABEL: Record<Locale, string> = {
  en: 'Professionals',
  fr: 'Professionnels',
  es: 'Profesionales',
  pt: 'Profissionais',
  de: 'Fachleute',
  nl: 'Professionals',
  it: 'Professionisti',
}

/** True if a path segment is one of the localized professionals-page slugs. */
export function isProfessionalsSlug(slug: string): boolean {
  return SLUG_SET.has(slug)
}

/** hreflang `languages` map (every locale + x-default) for the professionals page. */
export function professionalsLanguages(): Record<string, string> {
  const langs: Record<string, string> = { 'x-default': `${SITE_URL}/en/${PROFESSIONALS_SLUGS.en}` }
  for (const loc of Object.keys(PROFESSIONALS_SLUGS) as Locale[]) {
    langs[loc] = `${SITE_URL}/${loc}/${PROFESSIONALS_SLUGS[loc]}`
  }
  return langs
}

/**
 * Outbound link to the Tooolly veterinary-software comparison, by locale.
 *
 * Tooolly is a sister site from the same publisher. Its `veterinary-software`
 * category is NOT online yet, so this map is intentionally EMPTY: until a real
 * URL is filled in here, `tooollyUrl()` returns null and the page renders
 * WITHOUT the Tooolly call-out (never a broken link). When the category ships
 * and each URL answers 200, fill the entries below and redeploy. Locales with
 * no Tooolly equivalent (it, nl) fall back to the English guide.
 *
 * URL schema once live:
 *   fr -> https://tooolly.com/fr/meilleurs/<slug-fr>
 *   en -> https://tooolly.com/best/<slug-en>
 *   de -> https://tooolly.com/de/beste/<slug-de>
 *   es -> https://tooolly.com/es/mejores/<slug-es>
 *   pt -> https://tooolly.com/pt/melhores/<slug-pt>
 */
export const TOOOLLY_URLS: Partial<Record<Locale, string>> = {
  en: 'https://tooolly.com/best/veterinary-practice-software',
  fr: 'https://tooolly.com/fr/meilleurs/logiciel-veterinaire',
  de: 'https://tooolly.com/de/beste/tierarztsoftware',
  es: 'https://tooolly.com/es/mejores/software-veterinario',
  pt: 'https://tooolly.com/pt/melhores/software-veterinario',
  // it and nl have no Tooolly equivalent: tooollyUrl() falls back to the EN guide.
}

/** Resolved Tooolly URL for a locale, with EN fallback, or null when not live. */
export function tooollyUrl(locale: Locale): string | null {
  return TOOOLLY_URLS[locale] ?? TOOOLLY_URLS.en ?? null
}

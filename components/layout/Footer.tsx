import Link from 'next/link'
import type { Locale } from '@/app/[locale]/dictionaries'
import { getLocalizedCountryName } from '@/lib/countries'
import { getLocalizedCityName } from '@/lib/cityNames'
import { insuranceHref, INSURANCE_LABEL } from '@/lib/insuranceSlugs'
import { professionalsHref, PROFESSIONALS_LABEL } from '@/lib/professionalsSlugs'
import PawLogo from '@/components/ui/PawLogo'

interface FooterProps {
  locale: Locale
  dict: {
    footer: {
      explore: string
      destinations: string
      categories: string
      company: string
      about: string
      disclosure: string
      privacy?: string
      disclosureText: string
      copyright: string
    }
  }
}

export default function Footer({ locale, dict }: FooterProps) {
  const { footer } = dict
  return (
    <footer className="bg-night text-white/80 border-t-[1.6px] border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href={`/${locale}`} className="inline-block mb-4" aria-label="HotelsWithPets">
              <PawLogo light />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed">
              {footer.disclosureText}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="eyebrow text-lime mb-4">{footer.explore}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/destinations`} className="hover:text-lime transition-colors">{footer.destinations}</Link></li>
              <li><Link href={`/${locale}/categories`} className="hover:text-lime transition-colors">{footer.categories}</Link></li>
              <li><Link href={`/${locale}/dog-parks`} className="hover:text-lime transition-colors">{locale === 'fr' ? 'Parcs canins' : locale === 'es' ? 'Parques para perros' : locale === 'pt' ? 'Parques para cães' : locale === 'nl' ? 'Hondenparken' : locale === 'de' ? 'Hundeparks' : locale === 'it' ? 'Parchi per cani' : 'Dog parks'}</Link></li>
              <li><Link href={`/${locale}/countries`} className="hover:text-lime transition-colors">{locale === 'fr' ? 'Par pays' : locale === 'es' ? 'Por país' : locale === 'pt' ? 'Por país' : locale === 'nl' ? 'Per land' : locale === 'de' ? 'Nach Land' : locale === 'it' ? 'Per paese' : 'By country'}</Link></li>
              <li><Link href={insuranceHref(locale)} className="hover:text-lime transition-colors">{INSURANCE_LABEL[locale] ?? INSURANCE_LABEL.en}</Link></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="eyebrow text-lime mb-4">
              {locale === 'fr' ? 'Populaires' : locale === 'es' ? 'Populares' : locale === 'pt' ? 'Populares' : locale === 'nl' ? 'Populair' : locale === 'de' ? 'Beliebt' : locale === 'it' ? 'Popolari' : 'Popular'}
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { name: 'Amsterdam', slug: 'amsterdam' },
                { name: 'Paris', slug: 'paris' },
                { name: 'Barcelona', slug: 'barcelona' },
                { name: 'Berlin', slug: 'berlin' },
                { name: 'Lisbon', slug: 'lisbon' },
                { name: 'Rome', slug: 'rome' },
              ].map((city) => (
                <li key={city.slug}>
                  <Link href={`/${locale}/destinations/${city.slug}`} className="hover:text-lime transition-colors">
                    {getLocalizedCityName(city.slug, city.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="eyebrow text-lime mb-4">{footer.company}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/about`} className="hover:text-lime transition-colors">{footer.about}</Link></li>
              <li><Link href={professionalsHref(locale)} className="hover:text-lime transition-colors">{PROFESSIONALS_LABEL[locale] ?? PROFESSIONALS_LABEL.en}</Link></li>
              <li><Link href={`/${locale}/affiliate-disclosure`} className="hover:text-lime transition-colors">{footer.disclosure}</Link></li>
              <li><Link href={`/${locale}/privacy`} className="hover:text-lime transition-colors">{footer.privacy ?? 'Privacy Policy'}</Link></li>
              <li><Link href={`/${locale}/contact`} className="hover:text-lime transition-colors">{locale === 'fr' ? 'Contact' : locale === 'es' ? 'Contacto' : locale === 'pt' ? 'Contacto' : locale === 'nl' ? 'Contact' : locale === 'de' ? 'Kontakt' : locale === 'it' ? 'Contatti' : 'Contact'}</Link></li>
            </ul>
          </div>
        </div>

        {/* Country links */}
        <div className="border-t border-white/15 mt-10 pt-8">
          <p className="eyebrow text-lime mb-3">
            {locale === 'fr' ? 'Par pays' : locale === 'es' ? 'Por país' : locale === 'pt' ? 'Por país' : locale === 'nl' ? 'Per land' : locale === 'de' ? 'Nach Land' : locale === 'it' ? 'Per paese' : 'By country'}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {[
              { name: 'France', slug: 'france', flag: '🇫🇷' },
              { name: 'Spain', slug: 'spain', flag: '🇪🇸' },
              { name: 'Italy', slug: 'italy', flag: '🇮🇹' },
              { name: 'Germany', slug: 'germany', flag: '🇩🇪' },
              { name: 'Portugal', slug: 'portugal', flag: '🇵🇹' },
              { name: 'Belgium', slug: 'belgium', flag: '🇧🇪' },
              { name: 'Netherlands', slug: 'netherlands', flag: '🇳🇱' },
              { name: 'Austria', slug: 'austria', flag: '🇦🇹' },
              { name: 'Switzerland', slug: 'switzerland', flag: '🇨🇭' },
              { name: 'Denmark', slug: 'denmark', flag: '🇩🇰' },
              { name: 'Sweden', slug: 'sweden', flag: '🇸🇪' },
              { name: 'Norway', slug: 'norway', flag: '🇳🇴' },
              { name: 'Finland', slug: 'finland', flag: '🇫🇮' },
              { name: 'Poland', slug: 'poland', flag: '🇵🇱' },
              { name: 'Greece', slug: 'greece', flag: '🇬🇷' },
              { name: 'Croatia', slug: 'croatia', flag: '🇭🇷' },
            ].map((c) => (
              <Link
                key={c.slug}
                href={`/${locale}/countries/${c.slug}`}
                className="text-sm text-white/70 hover:text-lime transition-colors flex items-center gap-1"
              >
                <span>{c.flag}</span>
                <span>{getLocalizedCountryName(c.name, locale)}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Popular guides */}
        <div className="border-t border-white/15 mt-6 pt-6">
          <p className="eyebrow text-lime mb-3">
            {locale === 'fr' ? 'Guides populaires' : locale === 'es' ? 'Guías populares' : locale === 'pt' ? 'Guias populares' : locale === 'nl' ? 'Populaire gidsen' : locale === 'de' ? 'Beliebte Reiseführer' : locale === 'it' ? 'Guide popolari' : 'Popular guides'}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {[
              { en: 'Dog-friendly hotels Amsterdam', fr: 'Hôtels chiens Amsterdam', es: 'Hoteles perros Ámsterdam', pt: 'Hotéis com cães Amesterdão', de: 'Hundefreundliche Hotels Amsterdam', nl: 'Hondvriendelijke hotels Amsterdam', it: 'Hotel per cani Amsterdam', href: 'amsterdam/dog-friendly' },
              { en: 'Luxury hotels Paris', fr: 'Hôtels luxe Paris', es: 'Hoteles lujo París', pt: 'Hotéis luxo Paris', de: 'Luxushotels Paris', nl: 'Luxe hotels Parijs', it: 'Hotel di lusso Parigi', href: 'paris/luxury' },
              { en: 'Pet-friendly hotels Barcelona', fr: 'Hôtels animaux Barcelone', es: 'Hoteles mascotas Barcelona', pt: 'Hotéis com animais Barcelona', de: 'Tierfreundliche Hotels Barcelona', nl: 'Diervriendelijke hotels Barcelona', it: 'Hotel per animali Barcellona', href: 'barcelona/dog-friendly' },
              { en: 'Beach hotels Biarritz', fr: 'Hôtels plage Biarritz', es: 'Hoteles playa Biarritz', pt: 'Hotéis praia Biarritz', de: 'Strandhotels Biarritz', nl: 'Strandhotels Biarritz', it: 'Hotel sulla spiaggia Biarritz', href: 'biarritz/beach-access' },
              { en: 'Dog-friendly hotels Berlin', fr: 'Hôtels chiens Berlin', es: 'Hoteles perros Berlín', pt: 'Hotéis com cães Berlim', de: 'Hundefreundliche Hotels Berlin', nl: 'Hondvriendelijke hotels Berlijn', it: 'Hotel per cani Berlino', href: 'berlin/dog-friendly' },
              { en: 'Dog-friendly hotels Rome', fr: 'Hôtels chiens Rome', es: 'Hoteles perros Roma', pt: 'Hotéis com cães Roma', de: 'Hundefreundliche Hotels Rom', nl: 'Hondvriendelijke hotels Rome', it: 'Hotel per cani Roma', href: 'rome/dog-friendly' },
              { en: 'No pet fee hotels Amsterdam', fr: 'Hôtels sans frais animaux', es: 'Hoteles sin cargo mascota', pt: 'Hotéis sem suplemento animais', de: 'Hotels ohne Tiergebühr Amsterdam', nl: 'Hotels zonder huisdiertoeslag Amsterdam', it: 'Hotel senza supplemento animali Amsterdam', href: 'amsterdam/dogs-stay-free' },
              { en: 'Beach hotels Malaga', fr: 'Hôtels plage Malaga', es: 'Hoteles playa Málaga', pt: 'Hotéis praia Málaga', de: 'Strandhotels Málaga', nl: 'Strandhotels Málaga', it: 'Hotel sulla spiaggia Malaga', href: 'malaga/beach-access' },
              { en: 'Luxury hotels Milan', fr: 'Hôtels luxe Milan', es: 'Hoteles lujo Milán', pt: 'Hotéis luxo Milão', de: 'Luxushotels Mailand', nl: 'Luxe hotels Milaan', it: 'Hotel di lusso Milano', href: 'milan/luxury' },
              { en: 'Dog-friendly hotels Oslo', fr: 'Hôtels chiens Oslo', es: 'Hoteles perros Oslo', pt: 'Hotéis com cães Oslo', de: 'Hundefreundliche Hotels Oslo', nl: 'Hondvriendelijke hotels Oslo', it: 'Hotel per cani Oslo', href: 'oslo/dog-friendly' },
              { en: 'Beach hotels Split', fr: 'Hôtels plage Split', es: 'Hoteles playa Split', pt: 'Hotéis praia Split', de: 'Strandhotels Split', nl: 'Strandhotels Split', it: 'Hotel sulla spiaggia Spalato', href: 'split/beach-access' },
              { en: 'Luxury hotels Brussels', fr: 'Hôtels luxe Bruxelles', es: 'Hoteles lujo Bruselas', pt: 'Hotéis luxo Bruxelas', de: 'Luxushotels Brüssel', nl: 'Luxe hotels Brussel', it: 'Hotel di lusso Bruxelles', href: 'brussels/luxury' },
            ].map((g) => (
              <Link
                key={g.href}
                href={`/${locale}/${g.href}`}
                className="text-sm text-white/70 hover:text-lime transition-colors"
              >
                {locale === 'fr' ? g.fr : locale === 'es' ? g.es : locale === 'pt' ? g.pt : locale === 'de' ? g.de : locale === 'nl' ? g.nl : locale === 'it' ? g.it : g.en}
              </Link>
            ))}
          </div>
        </div>

        {/* Sitewide contact call-out */}
        <div className="border-t border-white/15 mt-6 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-white/70">
            {locale === 'fr' ? 'Une question, une correction ou un partenariat ?'
              : locale === 'es' ? '¿Una pregunta, una corrección o una colaboración?'
              : locale === 'pt' ? 'Uma questão, uma correção ou uma parceria?'
              : locale === 'de' ? 'Eine Frage, eine Korrektur oder eine Partnerschaft?'
              : locale === 'nl' ? 'Een vraag, een correctie of een partnerschap?'
              : locale === 'it' ? 'Una domanda, una correzione o una partnership?'
              : 'A question, a correction or a partnership?'}
          </p>
          <Link href={`/${locale}/contact`} className="inline-flex items-center gap-1.5 text-sm font-semibold bg-lime hover:bg-white border-[1.6px] border-lime hover:border-white text-ink px-5 py-2.5 rounded-full transition-colors whitespace-nowrap">
            {locale === 'fr' ? 'Nous contacter' : locale === 'es' ? 'Contáctanos' : locale === 'pt' ? 'Contacte-nos' : locale === 'de' ? 'Kontakt' : locale === 'nl' ? 'Contact' : locale === 'it' ? 'Contattaci' : 'Contact us'} →
          </Link>
        </div>
        <div className="mt-6 text-sm text-white/70">
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  )
}

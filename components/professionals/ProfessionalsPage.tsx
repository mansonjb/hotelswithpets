import Link from 'next/link'
import type { Locale } from '@/app/[locale]/dictionaries'
import { SITE_URL } from '@/lib/site'
import { PRO_COPY } from '@/lib/professionalsContent'
import { professionalsHref, tooollyUrl } from '@/lib/professionalsSlugs'
import ContactCTA from '@/components/ContactCTA'

const HOME_LABEL: Record<Locale, string> = {
  en: 'Home', fr: 'Accueil', es: 'Inicio', pt: 'Início', de: 'Startseite', nl: 'Home', it: 'Home',
}

/**
 * Shared "Professionals" page, rendered by each localized slug route. Every
 * user-facing string comes from PRO_COPY[locale]; nothing is hardcoded in EN.
 * The Tooolly call-out renders only when a live URL resolves (see
 * professionalsSlugs.ts), so the page never ships a broken link.
 */
export default function ProfessionalsPage({ locale }: { locale: Locale }) {
  const c = PRO_COPY[locale] ?? PRO_COPY.en
  const canonical = `${SITE_URL}${professionalsHref(locale)}`
  const tooolly = tooollyUrl(locale)

  // While the Tooolly link is not live, drop any FAQ that references it, so the
  // page never mentions a call-out that is not shown yet (nor broken links).
  const faq = tooolly ? c.faq : c.faq.filter((f) => !/tooolly/i.test(`${f.q} ${f.a}`))

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.heroTitle,
    inLanguage: c.lang,
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    author: { '@type': 'Person', name: 'Jean-Baptiste Manson', jobTitle: 'Founder & Editor', url: `${SITE_URL}/${locale}/about` },
    publisher: { '@type': 'Organization', name: 'HotelsWithPets.com', url: SITE_URL },
    mainEntityOfPage: canonical,
  }

  return (
    <main className="min-h-screen bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-electric text-white">
        <div className="relative max-w-5xl mx-auto px-4 py-16 sm:py-24">
          <nav className="text-sm text-white/70 mb-6">
            <Link href={`/${locale}`} className="hover:text-white">{HOME_LABEL[locale] ?? HOME_LABEL.en}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{c.breadcrumb}</span>
          </nav>
          <span className="eyebrow inline-block bg-lime text-ink border-[1.6px] border-ink rounded-full px-3 py-1.5 mb-5">
            {c.heroEyebrow}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] mb-5 max-w-3xl">
            {c.heroTitle}
          </h1>
          <p className="text-lg text-white/85 max-w-3xl mb-8">
            {c.heroIntro}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/85">
            {c.stats.map((s) => (
              <span key={s.label}><strong className="text-white text-lg">{s.n}</strong> {s.label}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* Intro */}
        <section>
          <p className="text-slate leading-relaxed mb-4">{c.introP1}</p>
          <p className="text-slate leading-relaxed">{c.introP2}</p>
        </section>

        {/* Hotels */}
        <section>
          <h2 className="text-2xl font-bold text-ink mb-4">{c.hotelsH2}</h2>
          <p className="text-slate leading-relaxed mb-5">{c.hotelsP1}</p>
          <ul className="space-y-2.5 mb-5">
            {c.hotelsList.map((item) => (
              <li key={item} className="flex gap-3 text-slate">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate leading-relaxed">{c.hotelsP2}</p>
          <div className="mt-6">
            <ContactCTA locale={locale} variant="generic" />
          </div>
        </section>

        {/* Vets, boarding, sitters, groomers */}
        <section>
          <h2 className="text-2xl font-bold text-ink mb-4">{c.prosH2}</h2>
          <p className="text-slate leading-relaxed mb-5">{c.prosP1}</p>
          <ul className="space-y-2.5 mb-5">
            {c.prosList.map((item) => (
              <li key={item} className="flex gap-3 text-slate">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate leading-relaxed">{c.prosP2}</p>
        </section>

        {/* Tooolly call-out: rendered only when a live URL resolves */}
        {tooolly && (
          <section>
            <div className="rounded-[22px] border-[1.6px] border-ink shadow-hard bg-white px-6 py-7 sm:px-8 sm:py-8">
              <span className="eyebrow text-electric">{c.tooollyEyebrow}</span>
              <h2 className="text-2xl font-bold text-ink mt-2 mb-3">{c.tooollyTitle}</h2>
              <p className="text-slate leading-relaxed mb-5 max-w-3xl">{c.tooollyBody}</p>
              <a
                href={tooolly}
                className="inline-flex items-center gap-2 text-sm font-semibold bg-ink text-white border-[1.6px] border-ink rounded-full px-5 py-2.5 hover:bg-electric hover:border-electric transition-colors"
              >
                {c.tooollyLink}
                <span aria-hidden="true">{'→'}</span>
              </a>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-ink mb-5">{c.faqH2}</h2>
          <div className="divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-semibold text-ink mb-2">{f.q}</h3>
                <p className="text-slate leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-slate">{c.updated}</p>
      </div>
    </main>
  )
}

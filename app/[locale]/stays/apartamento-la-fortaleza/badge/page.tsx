import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from '@/app/[locale]/dictionaries'
import { SITE_URL } from '@/lib/site'
import BadgeCopy from './BadgeCopy'

// Badge pickup page for the Apartamento La Fortaleza listing. ES only, noindex
// (utility page, not SEO content). The embeddable badge links dofollow to the
// live listing; keep rel="noopener" only (no nofollow) so the backlink counts.

const LISTING_URL = `${SITE_URL}/es/stays/apartamento-la-fortaleza`

const BADGE_CODE = `<a href="https://hotelswithpets.com/es/stays/apartamento-la-fortaleza" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:11px;text-decoration:none;font-family:'General Sans',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;background:#151524;color:#ffffff;border:2px solid #151524;border-radius:14px;padding:12px 17px;box-shadow:4px 4px 0 #3024eb">
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6" cy="10" r="2.2" fill="#e0ff54"/><circle cx="10.6" cy="6.3" r="2.2" fill="#e0ff54"/><circle cx="15.2" cy="6.3" r="2.2" fill="#e0ff54"/><circle cx="19" cy="10" r="2.2" fill="#e0ff54"/><path d="M12.4 11.2c2.8 0 5 2.1 5 4.5 0 1.9-1.5 2.9-3.1 2.9-1.1 0-1.5-.5-1.9-.5s-.8.5-1.9.5c-1.6 0-3.1-1-3.1-2.9 0-2.4 2.2-4.5 4.4-4.5z" fill="#e0ff54"/></svg>
  <span style="display:inline-flex;flex-direction:column;line-height:1.12">
    <span style="font-weight:700;font-size:13px;letter-spacing:.02em">PET-FRIENDLY APPROVED</span>
    <span style="font-size:10px;letter-spacing:.14em;color:#dcdcff;font-family:ui-monospace,Menlo,monospace">HOTELSWITHPETS.COM</span>
  </span>
</a>`

export const dynamicParams = false

export async function generateStaticParams() {
  return [{ locale: 'es' }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (locale !== 'es') return {}
  return {
    title: 'Tu badge Pet-Friendly Approved | Apartamento La Fortaleza',
    description:
      'Copia el código de tu badge Pet-Friendly Approved y pégalo en tu web. El sello enlaza con tu ficha en HotelsWithPets.',
    robots: { index: false, follow: true },
    alternates: { canonical: `${LISTING_URL}/badge` },
  }
}

const steps = [
  {
    k: '01',
    t: 'Copia el código',
    d: 'Pulsa "Copiar código". Es un bloque de HTML autónomo, no necesitas instalar ningún programa ni plugin.',
  },
  {
    k: '02',
    t: 'Pégalo en tu web',
    d: 'Pégalo donde quieras que aparezca el sello: el pie de página o la página de inicio funcionan muy bien. Si tu web la lleva otra persona, reenvíale este mismo bloque.',
  },
  {
    k: '03',
    t: 'Listo',
    d: 'El sello se muestra solo y, al pulsarlo, lleva a tus clientes a tu ficha verificada en HotelsWithPets.',
  },
]

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!hasLocale(locale)) notFound()
  if (locale !== 'es') notFound()

  return (
    <main className="bg-cream text-ink">
      <div className="max-w-3xl mx-auto px-6 sm:px-7 pb-16">
        <p className="eyebrow pt-6">Programa Pet-Friendly Approved · Apartamento La Fortaleza</p>

        <h1 className="font-display font-bold leading-[1.02] text-[clamp(30px,4.6vw,46px)] mt-3 mb-3">
          Tu badge Pet-Friendly Approved
        </h1>
        <p className="text-[17px] text-[#2c2c3c] max-w-[34em] mb-8">
          Este es tu sello de establecimiento verificado. Muéstralo en tu web: genera confianza en tus clientes y enlaza con tu ficha en HotelsWithPets.
        </p>

        {/* Live preview (same markup as the code below) */}
        <div className="mb-6">
          <span className="eyebrow">Así se verá</span>
          <div
            className="mt-3 border-[1.6px] border-ink rounded-[18px] p-8 flex items-center justify-center"
            style={{
              background:
                'radial-gradient(#e7e4dc 1.3px,transparent 1.3px) 0 0/18px 18px,#faf9f5',
            }}
          >
            <div dangerouslySetInnerHTML={{ __html: BADGE_CODE }} />
          </div>
        </div>

        {/* Copy block (client) */}
        <BadgeCopy code={BADGE_CODE} />

        {/* Install steps */}
        <div className="mt-12">
          <span className="eyebrow">Cómo ponerlo</span>
          <h2 className="font-display font-semibold text-[clamp(22px,3vw,30px)] mt-2 mb-5">En tres pasos.</h2>
          <div className="grid gap-3.5">
            {steps.map((s) => (
              <div
                key={s.k}
                className="border-[1.6px] border-ink rounded-2xl bg-white px-6 py-4 shadow-hard-sm flex gap-4 items-start"
              >
                <span className="font-mono text-electric font-bold text-[15px] mt-0.5">{s.k}</span>
                <div>
                  <div className="font-display font-semibold text-[17px]">{s.t}</div>
                  <p className="text-slate text-[15px] mt-1">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-10 bg-white border-[1.6px] border-ink rounded-[14px] px-6 py-4 text-[14.5px] text-[#2c2c3c]"
          style={{ borderLeft: '5px solid #e0ff54' }}
        >
          Mantén el enlace tal cual (sin modificarlo) para que el sello siga llevando a tu ficha. Cualquier duda, respóndenos al correo y te echamos una mano.
        </div>
      </div>
    </main>
  )
}

import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from '@/app/[locale]/dictionaries'
import { SITE_URL } from '@/lib/site'

// Owner-submitted listing (Miguel Ángel Eguiguren Elu, 2026-12-21). ES-only for now:
// the San Vicente de la Barquera destination is not built yet, so this is a
// standalone page with no destinations.json dependency. Other locales come with
// the full city later. All data below is exactly as declared by the owner; nothing
// is invented (no rating, no price, no Booking data).

const LISTING_PATH = 'stays/apartamento-la-fortaleza'
const OWNER_SITE = 'https://lafortaleza-sanvicente.es'
const PHONE = '+34 695 90 12 11'

export const dynamicParams = false
export const revalidate = 2592000 // 30j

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
  const title = 'Apartamento La Fortaleza, San Vicente de la Barquera'
  const description =
    'Apartamento pet-friendly de 114 m² en el centro de San Vicente de la Barquera (Cantabria), a pie de playa. Hasta 3 perros, gratis, sin límite de peso ni de raza. Ficha verificada con el titular.'
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/es/${LISTING_PATH}`,
      languages: {
        es: `${SITE_URL}/es/${LISTING_PATH}`,
        'x-default': `${SITE_URL}/es/${LISTING_PATH}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/es/${LISTING_PATH}`,
      siteName: 'HotelsWithPets.com',
      type: 'website',
    },
  }
}

const facts = [
  { k: 'Superficie', v: '114 m²' },
  { k: 'Dormitorios', v: '3' },
  { k: 'Capacidad', v: '6 personas' },
  { k: 'Acceso', v: 'Ascensor' },
  { k: 'Barreras', v: 'Sin escalones' },
]

const amenities = [
  { k: 'Espacio', v: 'Apartamento completo de 114 m²' },
  { k: 'Distribución', v: '3 dormitorios, hasta 6 personas' },
  { k: 'Accesibilidad', v: 'Ascensor y acceso sin escalones' },
  { k: 'Salón', v: 'TV de 65 pulgadas' },
  { k: 'Detalle', v: 'Piano Schumann' },
  { k: 'Servicios', v: 'Lavadora y secadora' },
  { k: 'Conexión', v: 'Fibra simétrica de 400 Mbps' },
  { k: 'Ubicación', v: 'A pie de playa, en el centro' },
  { k: 'Senderismo', v: 'Camino del Norte y Camino Lebaniego' },
]

const faqs = [
  {
    q: '¿Aceptan perros y cuántos?',
    a: 'Sí. El titular admite hasta 3 perros, sin límite de peso ni de raza.',
  },
  {
    q: '¿Hay suplemento por mascota?',
    a: 'No. La estancia con perro es totalmente gratuita, sin suplemento.',
  },
  {
    q: '¿Es accesible?',
    a: 'El apartamento cuenta con ascensor y acceso sin escalones.',
  },
  {
    q: '¿Cómo se reserva?',
    a: `La reserva se hace directamente con el alojamiento, por teléfono (${PHONE}) o a través de su web lafortaleza-sanvicente.es.`,
  },
]

const Paw = ({ size = 20, fill = '#151524' }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="6" cy="10" r="2.1" fill={fill} />
    <circle cx="10.5" cy="6.4" r="2.1" fill={fill} />
    <circle cx="15" cy="6.4" r="2.1" fill={fill} />
    <circle cx="18.5" cy="10" r="2.1" fill={fill} />
    <path
      d="M12.2 11.2c2.7 0 4.8 2 4.8 4.3 0 1.8-1.4 2.7-3 2.7-1 0-1.4-.4-2-.4s-1 .4-2 .4c-1.6 0-3-.9-3-2.7 0-2.3 2.1-4.3 4.2-4.3z"
      fill={fill}
    />
  </svg>
)

const Arrow = ({ stroke = '#fff' }: { stroke?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const HATCH =
  'repeating-linear-gradient(45deg,#f1efe8,#f1efe8 12px,#ece9e0 12px,#ece9e0 24px)'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!hasLocale(locale)) notFound()
  if (locale !== 'es') notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: 'Apartamento La Fortaleza',
    description:
      'Apartamento completo pet-friendly de 114 m² en el centro de San Vicente de la Barquera, a pie de playa. Admite hasta 3 perros sin coste.',
    url: `${SITE_URL}/es/${LISTING_PATH}`,
    telephone: PHONE,
    petsAllowed: true,
    numberOfRooms: 3,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Avenida de los Soportales 27, 4-A',
      postalCode: '39540',
      addressLocality: 'San Vicente de la Barquera',
      addressRegion: 'Cantabria',
      addressCountry: 'ES',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 43.3876, longitude: -4.3959 },
    floorSize: { '@type': 'QuantitativeValue', value: 114, unitCode: 'MTK' },
    sameAs: [OWNER_SITE],
  }

  return (
    <main className="bg-cream text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-5xl mx-auto px-6 sm:px-7">
        {/* Breadcrumb */}
        <p className="eyebrow pt-6">España · Cantabria · San Vicente de la Barquera</p>

        {/* Hero */}
        <header className="pt-3 pb-2">
          <div className="grid md:grid-cols-[1.25fr_.75fr] gap-10 items-start pt-3">
            <div>
              <h1 className="font-display font-bold leading-[1] text-[clamp(34px,5.4vw,58px)] mt-2 mb-3.5">
                Apartamento La Fortaleza
              </h1>
              <p className="text-[18px] text-[#2c2c3c] max-w-[28em] mb-4">
                Apartamento completo de 114 m² en pleno centro de San Vicente de la Barquera, a pie de playa y del Camino del Norte.
              </p>
              <span className="inline-flex items-center gap-2.5 bg-lime border-[1.6px] border-ink rounded-full px-[15px] py-2 font-semibold text-sm shadow-hard-sm">
                <Paw />
                Hasta 3 perros, gratis, sin límite de peso ni raza
              </span>
              <div className="flex flex-wrap gap-2.5 my-6">
                {facts.map((f) => (
                  <div key={f.k} className="border-[1.4px] border-ink rounded-xl bg-white px-3.5 py-2.5 min-w-[92px]">
                    <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-slate">{f.k}</div>
                    <div className="font-semibold text-[15px] mt-0.5">{f.v}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={OWNER_SITE}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2.5 font-semibold text-[15.5px] px-5 py-3.5 border-[1.6px] border-ink rounded-[13px] bg-electric text-white shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Ver disponibilidad <Arrow />
                </a>
                <a
                  href="#ubicacion"
                  className="inline-flex items-center gap-2.5 font-semibold text-[15.5px] px-5 py-3.5 border-[1.6px] border-ink rounded-[13px] bg-white text-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Cómo llegar
                </a>
              </div>
            </div>

            {/* Seal */}
            <div className="flex justify-center pt-2">
              <div
                className="inline-flex flex-col items-center gap-2 w-[184px] px-[18px] py-6 bg-ink text-white border-2 border-ink rounded-[20px] text-center"
                style={{ boxShadow: '7px 7px 0 #3024eb' }}
              >
                <span className="relative">
                  <span className="absolute -top-[30px] -right-[34px] w-[30px] h-[30px] bg-lime border-[1.6px] border-ink rounded-full flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12.5l4.2 4.2L19 7" stroke="#151524" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <Paw size={40} fill="#e0ff54" />
                </span>
                <span className="font-display font-bold text-[15px] leading-[1.1]">
                  PET-FRIENDLY
                  <br />
                  APPROVED
                </span>
                <span className="font-mono text-[9.5px] tracking-[0.1em] text-lavender">HOTELSWITHPETS.COM</span>
              </div>
            </div>
          </div>

          {/* Gallery: owner photo received (salón), more to come */}
          <div className="grid md:grid-cols-2 gap-3 mt-7 items-stretch">
            <div className="relative border-[1.6px] border-ink rounded-2xl overflow-hidden bg-white shadow-hard-sm min-h-[320px]">
              <Image
                src="/images/stays/la-fortaleza-salon.jpg"
                alt="Salón del Apartamento La Fortaleza con piano y zona de comedor"
                fill
                sizes="(max-width: 820px) 100vw, 520px"
                className="object-cover"
              />
            </div>
            <div
              className="border-[1.6px] border-ink rounded-2xl flex items-center justify-center text-slate font-mono text-[11px] uppercase tracking-[0.08em] text-center p-2.5 min-h-[320px]"
              style={{ background: HATCH }}
            >
              Más fotos próximamente
            </div>
          </div>
        </header>

        {/* Policy band */}
        <section className="py-12">
          <div className="bg-electric text-white border-[1.6px] border-ink rounded-[22px] px-8 py-8 shadow-hard flex gap-6 items-center flex-wrap">
            <div className="flex-1 min-w-[260px]">
              <div className="font-display font-bold text-[clamp(22px,3vw,30px)] leading-[1.1]">
                Hasta 3 perros. Totalmente gratis.
              </div>
              <div className="text-lavender text-[15px] mt-2">
                Sin suplemento, sin límite de peso ni de raza. Una de las políticas más abiertas de la guía.
              </div>
            </div>
            <Paw size={64} fill="#e0ff54" />
          </div>
        </section>

        {/* Amenities */}
        <section className="pb-12 pt-0">
          <div className="mb-5">
            <span className="eyebrow">El alojamiento</span>
            <h2 className="font-display font-semibold text-[clamp(24px,3.4vw,34px)] mt-2">Qué incluye.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {amenities.map((a) => (
              <div
                key={a.k}
                className="border-[1.6px] border-ink rounded-2xl bg-white px-[18px] py-4 shadow-hard-sm font-medium text-[15px]"
              >
                <span className="block font-mono text-[10px] tracking-[0.08em] uppercase text-slate mb-1">{a.k}</span>
                {a.v}
              </div>
            ))}
          </div>
        </section>

        {/* Location */}
        <section id="ubicacion" className="pb-12 pt-0">
          <div className="mb-5">
            <span className="eyebrow">Dónde está</span>
            <h2 className="font-display font-semibold text-[clamp(24px,3.4vw,34px)] mt-2">En el centro, junto al mar.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5 items-start">
            <div className="border-[1.6px] border-ink rounded-[18px] bg-white px-6 py-5 shadow-hard-sm">
              <p className="font-semibold text-[16px]">Avenida de los Soportales 27, 4-A</p>
              <p className="mt-1.5">39540 San Vicente de la Barquera, Cantabria, España</p>
              <p className="mt-3.5">
                <span className="eyebrow">Registro turístico</span>
                <br />
                G-101578
              </p>
              <p className="mt-3.5">
                <span className="eyebrow">Contacto directo</span>
                <br />
                {PHONE}
                <br />
                <a href={OWNER_SITE} target="_blank" rel="noopener" className="text-electric font-semibold">
                  lafortaleza-sanvicente.es
                </a>
              </p>
            </div>
            <div
              className="border-[1.6px] border-ink rounded-[18px] min-h-[220px] flex items-center justify-center text-slate font-mono text-[11px] tracking-[0.08em] uppercase"
              style={{
                background:
                  'radial-gradient(#e7e4dc 1.3px,transparent 1.3px) 0 0/18px 18px,#ecebff',
              }}
            >
              Mapa de San Vicente de la Barquera
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="pb-12 pt-0">
          <div
            className="bg-white border-[1.6px] border-ink rounded-[14px] px-6 py-4 text-[14.5px] text-[#2c2c3c]"
            style={{ borderLeft: '5px solid #e0ff54' }}
          >
            <strong>Ficha verificada.</strong> Datos facilitados directamente por Miguel Ángel Eguiguren Elu, titular del alojamiento, el 21 de diciembre de 2026. La política de mascotas se publica tal y como la declara el titular.
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-14 pt-0 max-w-[840px]">
          <div className="mb-5">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="font-display font-semibold text-[clamp(24px,3.4vw,34px)] mt-2">Antes de reservar.</h2>
          </div>
          <div className="border-t-[1.6px] border-ink">
            {faqs.map((f, i) => (
              <details key={i} className="border-b-[1.6px] border-ink py-[18px]" open={i === 0}>
                <summary className="font-display font-semibold text-[18px] cursor-pointer flex justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-electric font-mono">+</span>
                </summary>
                <p className="mt-3 text-slate text-[15px] max-w-[60em]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* CTA */}
      <div className="bg-ink text-white border-t-[1.6px] border-ink">
        <div className="max-w-5xl mx-auto px-6 sm:px-7 py-10 flex justify-between items-center gap-6 flex-wrap">
          <h2 className="font-display font-semibold text-[clamp(22px,3vw,30px)]">¿Viajas con tu perro a San Vicente?</h2>
          <a
            href={OWNER_SITE}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2.5 font-semibold text-[15.5px] px-5 py-3.5 border-[1.6px] border-ink rounded-[13px] bg-lime text-ink"
            style={{ boxShadow: '4px 4px 0 #3024eb' }}
          >
            Reservar con el alojamiento <Arrow stroke="#151524" />
          </a>
        </div>
      </div>
    </main>
  )
}

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/site'
import { PRO_COPY } from '@/lib/professionalsContent'
import { PROFESSIONALS_SLUGS, professionalsLanguages } from '@/lib/professionalsSlugs'
import ProfessionalsPage from '@/components/professionals/ProfessionalsPage'

const LOCALE = 'en' as const
const SLUG = PROFESSIONALS_SLUGS[LOCALE]

export function generateStaticParams() {
  return [{ locale: LOCALE }]
}

export const metadata: Metadata = {
  title: PRO_COPY[LOCALE].metaTitle,
  description: PRO_COPY[LOCALE].metaDescription,
  alternates: { canonical: `${SITE_URL}/${LOCALE}/${SLUG}`, languages: professionalsLanguages() },
  openGraph: {
    title: PRO_COPY[LOCALE].metaTitle,
    description: PRO_COPY[LOCALE].metaDescription,
    type: 'website',
    url: `${SITE_URL}/${LOCALE}/${SLUG}`,
    siteName: 'HotelsWithPets.com',
  },
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== LOCALE) notFound()
  return <ProfessionalsPage locale={LOCALE} />
}

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import {
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  business,
  faqJsonLd,
  serializeJsonLd,
  serviceJsonLd,
} from '@/lib/seo';
import { SERVICE_LINKS, SERVICE_PAGES, formatPrice } from '@/lib/services';

type Props = { params: Promise<{ service: string }> };

// Any other top-level path must stay a real 404
export const dynamicParams = false;

export function generateStaticParams(): { service: string }[] {
  return SERVICE_PAGES.map(({ slug }) => ({ service: slug }));
}

async function getContent(params: Props['params']) {
  const { service } = await params;
  return SERVICE_PAGES.find(({ slug }) => slug === service) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getContent(params);
  const url = `${SITE_URL}/${content.slug}`;
  return {
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    keywords: null,
    alternates: { canonical: url },
    openGraph: {
      title: content.heading,
      description: content.metaDescription,
      url,
      siteName: SITE_NAME,
      locale: 'uz_UZ',
      type: 'website',
      images: [{ ...OG_IMAGE, alt: `${content.name} — ${SITE_NAME}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.heading,
      description: content.metaDescription,
      images: [OG_IMAGE.url],
    },
  };
}

const h2 = 'text-2xl font-bold text-black mb-3';
const list = 'text-gray-600 space-y-2 list-disc list-inside max-w-3xl';

export default async function ServicePage({ params }: Props) {
  const content = await getContent(params);
  const path = `/${content.slug}`;
  const jsonLd = [
    serviceJsonLd(content.name, content.summary, path),
    faqJsonLd(content.faq),
    breadcrumbJsonLd([
      { name: 'Bosh sahifa', path: '/' },
      { name: content.name, path },
    ]),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {jsonLd.map((data) => (
        <script
          key={data['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
        />
      ))}
      <Header variant="solid" />
      <main className="flex-grow">
        <article className="max-w-screen-xl mx-auto px-6 md:px-16 lg:px-24 py-12 md:py-16">
          <div className="grid md:grid-cols-[1fr_320px] gap-8 mb-12 items-start">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-black mb-4">{content.heading}</h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">{content.summary}</p>
              <a
                href={`tel:${business.phone}`}
                className="inline-block bg-[#3a7d1e] text-white font-bold px-8 py-3 rounded-full hover:bg-[#2d6316] transition-colors"
              >
                Qo&apos;ng&apos;iroq qiling
              </a>
            </div>
            <div className="relative w-full aspect-[4/3] md:aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src={content.image}
                alt={`${content.name} Toshkentda — ${SITE_NAME}`}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <section>
              <h2 className={h2}>{content.name} narxi</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                <strong>
                  {`${formatPrice(content.priceFrom)}–${formatPrice(content.priceTo)} so'm`}
                </strong>
                {content.priceUnit ? ` (1 ${content.priceUnit} uchun)` : ''}. Aniq narx quyidagilarga bog&apos;liq:
              </p>
              <ul className={list}>
                {content.priceFactors.map((factor) => <li key={factor}>{factor}</li>)}
              </ul>
            </section>
            <section>
              <h2 className={h2}>{content.itemsTitle}</h2>
              <ul className={list}>
                {content.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <section className="mb-12">
            <h2 className={h2}>{content.tipsTitle}</h2>
            <ul className={list}>
              {content.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className={h2}>Ko&apos;p so&apos;raladigan savollar</h2>
            <div className="space-y-5 max-w-3xl">
              {content.faq.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-lg font-semibold text-black mb-1">{q}</h3>
                  <p className="text-gray-600 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>Boshqa xizmatlar</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {SERVICE_LINKS.filter(({ href }) => href !== path).map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-[#3a7d1e] font-semibold hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import { SERVICE_LINKS } from '@/lib/services';

export const SITE_URL = 'https://www.econur.uz';
export const SITE_NAME = 'Eco Nur';

// Shared social preview image; the declared size must match the real file
export const OG_IMAGE = {
  url: '/img/og-image.jpg',
  width: 1200,
  height: 630,
};

// JSON.stringify leaves "<" as is, so user text containing "</script>" could
// close the JSON-LD tag and run as code. The escaped form parses identically.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export const business = {
  name: 'Eco Nur',
  phone: '+998901243535',
  city: 'Toshkent',
  country: 'UZ',
  // Aniq manzil — Google Maps profili bilan AYNAN bir xil bo'lishi shart (NAP izchilligi)
  street: 'Quruvchi mahalla',
  district: 'Yunusobod tumani',
  postalCode: '', // bilsangiz qo'shing: masalan '100000'
  // Geo-koordinata — Maps'da nuqtangizni o'ng tugma bilan bosib nusxalang, keyin shu yerga yozing
  geo: {
    lat: 41.2876351, // Google Maps'dan olingan aniq koordinata
    lng: 69.228153,
  },
  priceFrom: 12000,
  priceTo: 15000,
  priceUnit: '1 kv.m',
};

const BUSINESS_ID = `${SITE_URL}/#business`;

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: business.name,
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    sameAs: ['https://t.me/gilamyuvish_econur'],
    telephone: business.phone,
    description:
      'Eco Nur — Toshkentda professional gilam yuvish, mebel tozalash va klining xizmatlari. 7+ yillik tajriba, 24/7 xizmat.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      addressLocality: business.city,
      // Tuman — region maydonida hududiy signal beradi
      addressRegion: business.district,
      ...(business.postalCode ? { postalCode: business.postalCode } : {}),
      addressCountry: business.country,
    },
    // geo faqat to'ldirilgan bo'lsa qo'shiladi (0,0 noto'g'ri nuqta yubormaslik uchun)
    ...(business.geo.lat && business.geo.lng
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: business.geo.lat,
            longitude: business.geo.lng,
          },
          // Xaritadagi aniq nuqtaga bevosita havola — lokal reyting signali
          hasMap: `https://www.google.com/maps?q=${business.geo.lat},${business.geo.lng}`,
        }
      : {}),
    areaServed: {
      '@type': 'City',
      name: 'Toshkent',
    },
    priceRange: '$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tozalash xizmatlari',
      itemListElement: SERVICE_LINKS.map(({ label, href }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: label, url: `${SITE_URL}${href}` },
      })),
    },
  };
}

// FAQ schema — Google'da "savol-javob" rich-snippet chiqaradi, CTR oshiradi
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

// Breadcrumb — qidiruv natijasida sayt yo'lini ko'rsatadi (URL o'rniga chiroyli yo'l)
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

// OfferCatalog — narxli xizmatlar ro'yxati. Google bahoni rich-snippet
// sifatida ko'rsatishi mumkin. Jadval bilan AYNAN bir manbadan to'ldiriladi.
export function offerCatalogJsonLd(
  name: string,
  offers: { name: string; description: string; priceFrom: number; priceTo: number; unit: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name,
    itemListElement: offers.map((o) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: o.name,
        description: o.description,
        provider: {
          '@type': 'LocalBusiness',
          name: business.name,
          url: SITE_URL,
          telephone: business.phone,
        },
        areaServed: business.city,
      },
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: o.priceFrom,
        maxPrice: o.priceTo,
        priceCurrency: 'UZS',
        unitText: o.unit,
      },
    })),
  };
}

// Review + AggregateRating — Google qidiruvda yulduzcha (★) reytingni
// chiqaradi. Sharhlar biznesga (LocalBusiness) biriktiriladi.
export function reviewsJsonLd(
  reviews: { author: string; date: string; rating: number; text: string }[],
) {
  const ratingValue =
    reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    url: SITE_URL,
    telephone: business.phone,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.district,
      addressCountry: business.country,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ratingValue.toFixed(1),
      reviewCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.date,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: r.text,
    })),
  };
}

export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_ID,
      name: business.name,
      url: SITE_URL,
      telephone: business.phone,
    },
    areaServed: business.city,
    url: `${SITE_URL}${path}`,
  };
}

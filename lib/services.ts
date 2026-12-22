export type ServicePageContent = {
  slug: string;
  name: string;
  image: string;
  priceFrom: number;
  priceTo: number;
  priceUnit?: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  summary: string; // answer-first paragraph: must make sense when quoted alone
  itemsTitle: string;
  items: string[];
  priceFactors: string[];
  tipsTitle: string;
  tips: string[];
  faq: { q: string; a: string }[];
};

export const GILAM_PATH = '/gilam-yuvish';

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    slug: 'mebel-tozalash',
    name: 'Yumshoq mebel tozalash',
    image: '/img/Divan.webp',
    priceFrom: 30000,
    priceTo: 120000,
    priceUnit: 'dona',
    metaTitle: 'Yumshoq mebel tozalash Toshkent: divan, stul | Eco Nur',
    metaDescription:
      "Toshkentda divan, kreslo va stullarni professional tozalash. Narxi donasiga 30 000–120 000 so'm, buyum turi va o'lchamiga qarab. 24/7: +998 90 124 35 35.",
    heading: 'Yumshoq mebel va stul tozalash Toshkentda',
    summary:
      "Eco Nur Toshkentda divan, kreslo, stul va boshqa yumshoq mebelni professional tozalaydi. Narxi donasiga 30 000 so'mdan 120 000 so'mgacha, buyum turi, o'lchami va holatiga qarab belgilanadi. Buyurtma 24/7 qabul qilinadi: +998 90 124 35 35.",
    itemsTitle: 'Nimalarni tozalaymiz?',
    items: ['Divanlar', 'Kreslolar', 'Oshxona va ofis stullari', 'Boshqa yumshoq qoplamali mebel'],
    priceFactors: [
      "Buyum turi: stul, kreslo yoki divan",
      "O'lchami va o'rindiqlar soni",
      "Mato turi va dog'larning holati",
    ],
    tipsTitle: 'Usta kelguncha nima qilish kerak?',
    tips: [
      "Yangi to'kilgan suyuqlikni toza oq mato bilan bosib shimdiring, ishqalamang: ishqalansa, dog' kengayadi.",
      "Dog' ustiga oqartiruvchi yoki kuchli kimyoviy vosita sepmang, mato rangi o'chishi mumkin.",
      "Dog' nimadan qolganini eslab qoling va ustaga ayting.",
      "Mebel ustidagi va oldidagi buyumlarni olib qo'ying.",
    ],
    faq: [
      {
        q: 'Toshkentda divan tozalash qancha turadi?',
        a: "Eco Nur'da yumshoq mebel tozalash donasiga 30 000 so'mdan 120 000 so'mgacha. Aniq narx mebel turi, o'lchami va holatiga bog'liq, qo'ng'iroq qilsangiz bepul maslahat beramiz.",
      },
      {
        q: 'Faqat stullarni ham tozalatsa bo\'ladimi?',
        a: 'Ha, stullarni ham tozalaymiz. Buyurtma berishda stullar sonini ayting, narxini shunga qarab aytamiz.',
      },
      {
        q: 'Buyurtma berishda nimalarni aytish kerak?',
        a: "Mebel turi, soni, taxminiy o'lchami, dog' bor-yo'qligi va manzilingizni ayting. Tozalash vaqti va tartibi qo'ng'iroq paytida kelishiladi.",
      },
    ],
  },
  {
    slug: 'korpacha-yuvish',
    name: "Ko'rpa va korpacha yuvish",
    image: '/img/Korpacha.webp',
    priceFrom: 50000,
    priceTo: 80000,
    priceUnit: 'dona',
    metaTitle: "Ko'rpa va korpacha yuvish Toshkent, narxi | Eco Nur",
    metaDescription:
      "Toshkentda ko'rpa, korpacha va yostiq yuvish. Narxi donasiga 50 000–80 000 so'm, o'lchami va holatiga qarab. Buyurtma 24/7 qabul qilinadi: +998 90 124 35 35.",
    heading: "Ko'rpa va korpacha yuvish Toshkentda",
    summary:
      "Eco Nur Toshkentda ko'rpa, korpacha va yostiqlarni professional yuvadi. Narxi donasiga 50 000 so'mdan 80 000 so'mgacha, o'lchami va holatiga qarab belgilanadi. Buyurtma 24/7 qabul qilinadi: +998 90 124 35 35.",
    itemsTitle: 'Nimalarni yuvamiz?',
    items: ["Ko'rpalar", 'Korpachalar', 'Yostiqlar'],
    priceFactors: ["Buyum turi va o'lchami", "Ichidagi to'ldirgich va qalinligi", "Dog' va hidning holati"],
    tipsTitle: 'Topshirishdan oldin nimaga e\'tibor berish kerak?',
    tips: [
      "Buyumlarni sanab qo'ying va sonini yozib oling.",
      "Yirtilgan yoki choki ketgan joyi bo'lsa, oldindan ayting.",
      "Ichidagi to'ldirgichni ayting: paxta, jun yoki sintetika.",
      "Yuvilgan ko'rpa va korpachani faqat to'liq qurigach taxlab qo'ying, nam holda taxlansa hidlanib qoladi.",
    ],
    faq: [
      {
        q: 'Toshkentda korpacha yuvish qancha turadi?',
        a: "Eco Nur'da ko'rpa va korpacha yuvish donasiga 50 000 so'mdan 80 000 so'mgacha. Aniq narx o'lchami va holatiga bog'liq.",
      },
      {
        q: 'Yostiqlarni ham yuvasizmi?',
        a: "Ha, ko'rpa va korpacha bilan birga yostiqlarni ham tozalaymiz. Sonini buyurtma berishda ayting.",
      },
      {
        q: 'Buyurtma berishda nimalarni aytish kerak?',
        a: "Buyumlar soni, taxminiy o'lchami, ichidagi to'ldirgich, dog' bor-yo'qligi va manzilingizni ayting. Tayyor bo'lish muddati qo'ng'iroq paytida kelishiladi.",
      },
    ],
  },
  {
    slug: 'burchatka-tozalash',
    name: 'Burchatka va kafel tozalash',
    image: '/img/Burchatka.webp',
    priceFrom: 15000,
    priceTo: 30000,
    metaTitle: 'Burchatka va kafel tozalash Toshkent, narxi | Eco Nur',
    metaDescription:
      "Toshkentda hovli, yo'lak va ayvondagi burchatka (bruschatka) hamda kafelni tozalash. Narxi 15 000–30 000 so'm, yuzaning holatiga qarab. ☎ +998 90 124 35 35.",
    heading: 'Burchatka va kafel tozalash Toshkentda',
    summary:
      "Eco Nur Toshkentda hovli, yo'lak va ayvonlardagi burchatka (bruschatka) hamda kafelni tozalaydi. Narxi 15 000 so'mdan 30 000 so'mgacha, yuzaning maydoni va holatiga qarab belgilanadi. Buyurtma 24/7 qabul qilinadi: +998 90 124 35 35.",
    itemsTitle: 'Qayerlarni tozalaymiz?',
    items: ["Hovli va yo'laklardagi burchatka", 'Ayvon va kirish joylari', 'Kafel yuzalar'],
    priceFactors: ['Tozalanadigan maydon', "Kir, mox yoki dog'ning holati", 'Yuza turi: burchatka yoki kafel'],
    tipsTitle: 'Tozalashdan oldin tayyorgarlik',
    tips: [
      "Hovlidagi mashina, mebel va gultuvaklarni olib qo'ying.",
      "Taxminiy maydonni o'lchang: uzunligini eniga ko'paytirsangiz, kvadrat metr chiqadi.",
      "Ko'chgan yoki singan tosh va plitkalarni oldindan ko'rsating.",
      "Moy yoki bo'yoq dog'i bo'lsa, alohida ayting.",
    ],
    faq: [
      {
        q: 'Toshkentda burchatka tozalash qancha turadi?',
        a: "Eco Nur'da burchatka va kafel tozalash narxi 15 000 so'mdan 30 000 so'mgacha. Maydon va yuzaning holatini aytsangiz, umumiy narxini hisoblab beramiz.",
      },
      {
        q: 'Burchatka va bruschatka bitta narsami?',
        a: "Ha. Hovli va yo'laklarga yotqiziladigan toshni odamlar burchatka, bruschatka yoki yotqizma tosh deb ataydi.",
      },
      {
        q: 'Buyurtma berishda nimalarni aytish kerak?',
        a: "Manzil, taxminiy maydon, yuza turi va qanday dog'lar borligini ayting.",
      },
    ],
  },
];

export const SERVICE_LINKS: { label: string; href: string }[] = [
  { label: 'Gilam yuvish', href: GILAM_PATH },
  ...SERVICE_PAGES.map(({ name, slug }) => ({ label: name, href: `/${slug}` })),
];

// Service ids come from the backend catalogue
export const SERVICE_PATH_BY_ID: Record<number, string> = {
  1: GILAM_PATH,
  2: '/mebel-tozalash',
  3: '/korpacha-yuvish',
  4: '/burchatka-tozalash',
};

export function formatPrice(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

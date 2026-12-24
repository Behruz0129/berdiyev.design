/**
 * Grafik dizayn ishlari — `/graphic` sahifasi va PDF portfolio shu yerdan o'qiydi.
 *
 * Bo'lim matnlari (sarlavha, tavsif) tarjimada: `graphic.sections.<id>`.
 * Rasm o'lchami bu yerda yozilgan, chunki galereya ustunlarda (masonry)
 * turadi va brauzer rasm yuklanmasdan oldin joyini bilishi kerak —
 * aks holda sahifa yuklanayotganda sakraydi.
 *
 * `ai: true` — illyustratsiyasi AI (Gemini) yordamida chizilgan ish.
 * Kompozitsiya, tipografiya va brend tizimi — qo'lda. Bu halol belgilanadi.
 */
export type GraphicItem = {
  src: string;
  w: number;
  h: number;
  /** Ish nomi — brend yoki mijoz nomi, tarjima qilinmaydi. */
  name: string;
};

export type GraphicVideo = {
  src: string;
  poster: string;
  name: string;
};

export type GraphicSection = {
  id: "featured" | "reels" | "carousel" | "posters" | "print" | "series" | "thumbnails" | "motion";
  /** Ustunlar soni katta ekranda. */
  columns: 2 | 3 | 4 | 6;
  ai?: boolean;
  items?: GraphicItem[];
  videos?: GraphicVideo[];
};

const g = (file: string, w: number, h: number, name: string): GraphicItem => ({
  src: `/graphic/${file}.jpg`,
  w,
  h,
  name,
});

export const graphicSections: GraphicSection[] = [
  {
    id: "reels",
    columns: 6,
    ai: true,
    items: [
      g("reels-2", 900, 1600, "Modme · Reels"),
      g("reels-3", 900, 1600, "Modme · Reels"),
      g("reels-4", 900, 1600, "Modme · Reels"),
      g("reels-5", 900, 1600, "Modme · Reels"),
      g("reels-6", 900, 1600, "Modme · Reels"),
      g("reels-1", 900, 1600, "Modme · Reels"),
    ],
  },
  {
    id: "carousel",
    columns: 3,
    items: [
      g("carousel-1", 1080, 1350, "Modme · Instagram"),
      g("carousel-2", 1080, 1350, "Modme · Instagram"),
      g("carousel-3", 1080, 1350, "Modme · Instagram"),
      g("carousel-4", 1080, 1350, "Modme · Instagram"),
      g("carousel-5", 1080, 1350, "Modme · Instagram"),
      g("carousel-6", 1080, 1350, "Modme · Instagram"),
    ],
  },
  {
    id: "posters",
    columns: 3,
    items: [
      g("good-uzbek", 450, 800, "Good Uzbek · Poster"),
      g("yoki", 565, 800, "YOKI · Apparel"),
      g("ad-crm-lms", 900, 1600, "Modme · CRM & LMS"),
      g("porla-light", 599, 800, "PORLA · Marathon"),
      g("pdp", 800, 800, "PDP University"),
      g("ad-sms", 1024, 1280, "Modme · SMS & IP"),
      g("porla-dark", 599, 800, "PORLA · Marathon"),
      g("carousel-gamification", 1080, 1350, "Modme · Gamification"),
      g("ig-carousel", 764, 800, "Instagram · Carousel"),
    ],
  },
  {
    id: "print",
    columns: 2,
    items: [
      g("card-front", 1600, 933, "Modme · Business card"),
      g("card-back", 1600, 933, "Modme · Business card"),
      g("badges", 1280, 960, "Modme · Staff badges"),
      g("pixel-perfect", 800, 488, "Pixel Perfect · Poster"),
    ],
  },
  {
    id: "series",
    columns: 4,
    ai: true,
    items: [
      g("series-01", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-02", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-05", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-08", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-09", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-13", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-16", 900, 1600, "«Agar sen 1950-yilda…»"),
      g("series-18", 900, 1600, "«Agar sen 1950-yilda…»"),
    ],
  },
  {
    id: "thumbnails",
    columns: 2,
    items: [
      g("thumb-mobilografiya", 800, 451, "YouTube · Mobilografiya"),
      g("thumb-money", 800, 454, "YouTube · Money Management"),
      g("thumb-nima-edi", 800, 450, "YouTube · Gaming"),
      g("thumb-qorqitmoqchi", 800, 450, "YouTube · Gaming"),
    ],
  },
  {
    id: "motion",
    columns: 2,
    videos: [
      { src: "/graphic/motion-ui.mp4", poster: "/graphic/motion-ui.jpg", name: "Modme · Product motion" },
      { src: "/graphic/motion-tv.mp4", poster: "/graphic/motion-tv.jpg", name: "Modme · TV presentation" },
    ],
  },
];

/**
 * Sahifa tepasidagi «Tanlangan ishlar». Yangi rasm qo'shmaydi — pastdagi
 * bo'limlardan eng kuchlilarini oldinga chiqaradi, shuning uchun umumiy
 * hisobga kirmaydi. Tartib ataylab aralash: turli mijoz va uslub yonma-yon
 * tursin, birinchi ekran faqat Modme bo'lib ko'rinmasin.
 *
 * AI illyustratsiyali ishlar (reels, series) bu yerga kiritilmagan: ularning
 * izohi butun bo'limga tegishli va o'z bo'limida turadi.
 */
const featuredFiles = [
  "good-uzbek",
  "porla-dark",
  "yoki",
  "ad-sms",
  "badges",
  "pdp",
  "thumb-mobilografiya",
  "carousel-1",
];

export const featuredSection: GraphicSection = {
  id: "featured",
  columns: 4,
  items: featuredFiles.flatMap((file) =>
    graphicSections
      .flatMap((s) => s.items ?? [])
      .filter((item) => item.src === `/graphic/${file}.jpg`),
  ),
};

/** PDF portfolio — sahifadagi «Yuklab olish» tugmasi shu faylga olib boradi. */
export const graphicPdf = "/graphic/Behruz-Berdiyev-Graphic-Design-Portfolio.pdf";

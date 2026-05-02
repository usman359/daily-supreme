/** Mock homepage content — replace with CMS/API later. */

export type Story = {
  id: string;
  title: string;
  image?: string;
  excerpt?: string;
  time?: string;
  href: string;
  video?: boolean;
};

export type OpinionItem = {
  id: string;
  title: string;
  author: string;
  avatarSeed: string;
  href: string;
};

const q = (w: number, h: number) =>
  `?auto=format&fit=crop&w=${w}&h=${h}&q=72` as const;

export const images = {
  hero: `https://images.unsplash.com/photo-1589829545856-d10d557cf95f${q(1200, 675)}`,
  ad: `https://images.unsplash.com/photo-1478720568477-152d9b164e26${q(1200, 280)}`,
  promo: `https://images.unsplash.com/photo-1611162617474-5b21e879e113${q(400, 500)}`,
  cricket: `https://images.unsplash.com/photo-1531415074968-036ba1b575da${q(900, 600)}`,
  pak1: `https://images.unsplash.com/photo-1565008576549-57569a49371d${q(200, 200)}`,
  pak2: `https://images.unsplash.com/photo-1526304640581-d334cdbbf45e${q(200, 200)}`,
  pak3: `https://images.unsplash.com/photo-1453873532364-433e6052778b${q(200, 200)}`,
  four1: `https://images.unsplash.com/photo-1439066615861-d1af74d74000${q(600, 340)}`,
  four2: `https://images.unsplash.com/photo-1584308666744-24d5c474b2ae${q(600, 340)}`,
  four3: `https://images.unsplash.com/photo-1519003722824-cd8fbd273e2e${q(600, 340)}`,
  four4: `https://images.unsplash.com/photo-1529107386315-e1a2ed48a620${q(600, 340)}`,
  life: `https://images.unsplash.com/photo-1540420773420-3366772f4999${q(800, 500)}`,
  fact: `https://images.unsplash.com/photo-1450101499163-c8848c66ca85${q(800, 500)}`,
  lead: `https://images.unsplash.com/photo-1580121441575-91bcb430cc21${q(900, 560)}`,
  fuel: `https://images.unsplash.com/photo-1578662996442-48f60103fc96${q(600, 400)}`,
  utilGold: `https://images.unsplash.com/photo-1610375461246-83a971d0b9d4${q(200, 200)}`,
  utilFuel: `https://images.unsplash.com/photo-1549317661-bd32c8ce0db2${q(200, 200)}`,
  utilWeather: `https://images.unsplash.com/photo-1504608524841-42fe6f032b4b${q(200, 200)}`,
  utilPrayer: `https://images.unsplash.com/photo-1519817914152-22d216bb9170${q(200, 200)}`,
  ent: `https://images.unsplash.com/photo-1485846234645-a62644f84728${q(700, 400)}`,
  intl: `https://images.unsplash.com/photo-1526406915894-7d65f11f1b2e${q(700, 400)}`,
  vidFeat: `https://images.unsplash.com/photo-1536240478700-b869070f9279${q(900, 506)}`,
  vid1: `https://images.unsplash.com/photo-1492691527719-9d1e07e534b4${q(320, 180)}`,
  vid2: `https://images.unsplash.com/photo-1574267432553-4b4628081c31${q(320, 180)}`,
  featL: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d${q(500, 700)}`,
  featR: `https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca${q(700, 500)}`,
  grid5a: `https://images.unsplash.com/photo-1504384308090-c54be3855836${q(400, 300)}`,
  grid5b: `https://images.unsplash.com/photo-1451187580459-43490279c0fa${q(400, 300)}`,
  grid5c: `https://images.unsplash.com/photo-1454023492550-5696f8b10d66${q(400, 300)}`,
  grid5d: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3${q(400, 300)}`,
  grid5e: `https://images.unsplash.com/photo-1504711434969-e33886174f5d${q(400, 300)}`,
  pkBig: `https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca${q(800, 520)}`,
  blog: `https://images.unsplash.com/photo-1509099836639-18ba1795216d${q(800, 450)}`,
  biz: `https://images.unsplash.com/photo-1556910103-1c02745aae4d${q(800, 450)}`,
  row4a: `https://images.unsplash.com/photo-1581094794329-c8112a89af12${q(400, 300)}`,
  row4b: `https://images.unsplash.com/photo-1526304640581-d334cdbbf45e${q(400, 300)}`,
  row4c: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d${q(400, 300)}`,
  row4d: `https://images.unsplash.com/photo-1511895426328-dc8714191300${q(400, 300)}`,
} as const;

export const utilityLinks = [
  { label: "TRIBUNE ENGLISH", href: "#" },
  { label: "LIVE STREAMING", href: "#" },
  { label: "EPAPER", href: "#" },
] as const;

export const navCategories: { label: string; href: string }[] = [
  { label: "صفحہ اول", href: "/" },
  { label: "تازہ ترین", href: "#" },
  { label: "پاکستان", href: "#" },
  { label: "انٹرنیشنل", href: "#" },
  { label: "کھیل", href: "#" },
  { label: "انٹرٹینمنٹ", href: "#" },
  { label: "بزنس", href: "#" },
  { label: "صحت", href: "#" },
  { label: "سائنس و ٹیکنالوجی", href: "#" },
  { label: "ویڈیوز", href: "#" },
];

export const heroMain = {
  title:
    "بین الاقوامی صورتحال پر گہری نظر: اہم ترین واقعات اور تجزیات ایک جگہ",
  href: "#",
};

export const heroSideList: Story[] = [
  {
    id: "h1",
    title: "کرکٹ ورلڈ کپ: کوالیفائر مرحلے میں دلچسپ مقابلے جاری",
    time: "اپ ڈیٹ 10:42",
    href: "#",
  },
  {
    id: "h2",
    title: "سونے کے نرخ میں معمولی کمی، عالمی منڈیوں کا رجحان",
    time: "اپ ڈیٹ 09:15",
    href: "#",
  },
  {
    id: "h3",
    title: "پٹرولیم مصنوعات کی قیمتوں میں حتمی فیصلہ متوقع",
    time: "اپ ڈیٹ 08:03",
    href: "#",
  },
  {
    id: "h4",
    title: "موسم: اگلے چوبیس گھنٹوں میں بارش کا امکان کم",
    time: "اپ ڈیٹ 07:55",
    href: "#",
  },
];

export const pakistanStories: Story[] = [
  {
    id: "p1",
    title: "وفاقی دارالحکومت میں ٹریفک انتظامات میں بہتری کا منصوبہ",
    image: images.pak1,
    href: "#",
  },
  {
    id: "p2",
    title: "صوبائی حکومت کا تعلیم کے بجٹ میں اضافے کا اعلان",
    image: images.pak2,
    href: "#",
  },
  {
    id: "p3",
    title: "بجلی کی فراہمی میں استحکام، شہری ریلیف کیسے ملے گا؟",
    image: images.pak3,
    href: "#",
  },
  {
    id: "p4",
    title: "زرعی شعبے کے لیے نئی سبسڈی اسکیم کا نوٹیفکیشن جاری",
    image: images.pak1,
    href: "#",
  },
];

export const sportsLead: Story = {
  id: "s0",
  title: "قومی ٹیم کے کوچنگ اسٹاف میں تبدیلیوں پر غور شروع",
  excerpt:
    "ذرائع کے مطابق اگلے ہفتے تک حتمی فیصلہ متوقع ہے۔ کھلاڑیوں کی فٹنس اور فارمیٹ کے مطابق حکمت عملی پر زور دیا جائے گا۔",
  image: images.cricket,
  time: "2 مئی 2026",
  href: "#",
};

export const sportsSecondary: Story[] = [
  {
    id: "s1",
    title: "پی ایس ایل: اگلے سیزن کی تیاریاں، فرنچائزز سے رائے طلب",
    image: images.four2,
    href: "#",
  },
  {
    id: "s2",
    title: "قومی ہاکی ٹیم کا تربیتی کیمپ کل سے شروع",
    image: images.four3,
    href: "#",
  },
  {
    id: "s3",
    title: "فٹبال لیگ: پوائنٹ ٹیبل میں سرفراز ٹیمیں کون سی؟",
    image: images.four4,
    href: "#",
  },
  {
    id: "s4",
    title: "اولمپک تیاریوں کے لیے نئے معاہدے طے پانے میں",
    image: images.four1,
    href: "#",
  },
];

export const fourUpStories: Story[] = [
  {
    id: "4u1",
    title: "سیاحتی مقامات پر رش بڑھنے سے مقامی انتظامیہ الرٹ",
    image: images.four1,
    href: "#",
  },
  {
    id: "4u2",
    title: "صحت کے ماہرین کا موسم گرما میں حفاظتی اقدامات پر زور",
    image: images.four2,
    href: "#",
  },
  {
    id: "4u3",
    title: "ٹیکنالوجی شعبے میں نوجوانوں کے لیے نئے مواقع",
    image: images.four3,
    href: "#",
  },
  {
    id: "4u4",
    title: "دو ممالک کے درمیان تجارتی روابط مضبوط کرنے پر اتفاق",
    image: images.four4,
    href: "#",
  },
];

export const lifestyleFeature: Story = {
  id: "lf",
  title: "لائف اسٹائل: غذائی اجزاء سے بھرپور موسمی سبزیاں کیسے منتخب کریں؟",
  excerpt:
    "ماہرین کا کہنا ہے کہ مقامی اور تازہ سبزیاں نہ صرف ذائقہ بہتر دیتی ہیں بلکہ صحت کے لیے بھی مفید ہوتی ہیں۔",
  image: images.life,
  href: "#",
};

export const factCheckFeature: Story = {
  id: "fc",
  title: "فیکٹ چیک: سوشل میڈیا پر وائرل دستاویز کی حقیقت کیا ہے؟",
  excerpt:
    "سرکاری ذرائع نے تصدیق کی ہے کہ یہ نوٹیفیکیشن جعلی ہے۔ صارفین سے درخواست ہے کہ تصدیق کے بغیر شیئر نہ کریں۔",
  image: images.fact,
  href: "#",
};

export const specialNews: Story[] = [
  {
    id: "sp1",
    title: "بینکوں میں ڈیجیٹل لین دین میں اضافہ، صارفین کو فوائد",
    image: images.pak2,
    href: "#",
  },
  {
    id: "sp2",
    title: "شہریوں کے لیے نئی ہیلپ لائن کا افتتاح",
    image: images.pak3,
    href: "#",
  },
  {
    id: "sp3",
    title: "پبلک ٹرانسپورٹ میں سمارٹ کارڈ سہولت پھیل گئی",
    image: images.pak1,
    href: "#",
  },
  {
    id: "sp4",
    title: "موسمی الرٹ: ساحلی علاقوں میں احتیاط کی ہدایات",
    image: images.four4,
    href: "#",
  },
];

export const leadColumn: Story = {
  id: "lead",
  title:
    "عالمی منظرنامے میں اہم پیش رفت: ماہرین کا تفصیلی جائزہ اور ممکنہ اثرات",
  excerpt:
    "ماہرین کا کہنا ہے کہ آنے والے ہفتوں میں مزید وضاحتیں سامنے آئیں گی۔",
  image: images.lead,
  href: "#",
};

export const leadSubList: Story[] = [
  {
    id: "ls1",
    title: "اقتصادی اشاریوں میں معمولی بہتری، مارکیٹ کا ردعمل",
    image: images.pak2,
    href: "#",
  },
  {
    id: "ls2",
    title: "توانائی کے منصوبوں پر پیش رفت کا جائزہ اجلاس میں پیش",
    href: "#",
  },
  {
    id: "ls3",
    title: "نوجوانوں کے لیے ہنر مندانہ تربیت کے نئے مراکز",
    image: images.pak3,
    href: "#",
  },
];

export const popularNews: Story = {
  id: "pop",
  title: "مقبول خبریں: توانائی کے شعبے میں اصلاحات پر توجہ مرکوز",
  image: images.fuel,
  href: "#",
};

export const opinions: OpinionItem[] = [
  {
    id: "o1",
    title: "جمہوریت اور اداروں کے درمیان توازن کیوں ضروری ہے؟",
    author: "علی حیدر",
    avatarSeed: "a1",
    href: "#",
  },
  {
    id: "o2",
    title: "معیشت میں استحکام کے لیے طویل المدتی پالیسیوں کی ضرورت",
    author: "سارہ خان",
    avatarSeed: "a2",
    href: "#",
  },
  {
    id: "o3",
    title: "ڈیجیٹل میڈیا اور ذمہ دار صحافت کے چیلنجز",
    author: "احمد رضا",
    avatarSeed: "a3",
    href: "#",
  },
  {
    id: "o4",
    title: "تعلیم کے معیار میں بہتری: عملی اقدامات کیا ہوں؟",
    author: "فاطمہ نواز",
    avatarSeed: "a4",
    href: "#",
  },
];

export const topNewsRow: Story[] = [
  {
    id: "t1",
    title: "بین الاقوامی کانفرنس میں شرکت کی دعوتیں جاری",
    href: "#",
  },
  {
    id: "t2",
    title: "نئی ٹیکنالوجی کے تجرباتی منصوبے کا آغاز",
    image: images.pak1,
    href: "#",
  },
  {
    id: "t3",
    title: "شہری سہولت مراکز میں اوقات کار میں توسیع",
    href: "#",
  },
];

export const cardGrid12: Story[] = Array.from({ length: 12 }, (_, i) => ({
  id: `g-${i}`,
  title: `خبر ${i + 1}: اہم ترین پیش رفت اور تفصیلات جانیں`,
  excerpt: i % 3 === 0 ? "مختصر خلاصہ: پس منظر اور اگلے مراحل پر نظر۔" : undefined,
  image: [images.grid5a, images.grid5b, images.grid5c, images.grid5d][i % 4],
  href: "#",
  video: i === 2 || i === 7,
}));

export const videoList: Story[] = [
  {
    id: "v1",
    title: "خصوصی رپورٹ: شہر کی ترقیاتی منصوبہ بندی پر مباحثہ",
    image: images.vid1,
    href: "#",
    video: true,
  },
  {
    id: "v2",
    title: "کھیلوں کی دنیا: ہفتے بھر کی جھلکیاں ایک نظر میں",
    image: images.vid2,
    href: "#",
    video: true,
  },
  {
    id: "v3",
    title: "صحت سے متعلق عام سوالات، ماہر ڈاکٹر کے جوابات",
    image: images.vid1,
    href: "#",
    video: true,
  },
];

export const featuredPair: Story[] = [
  {
    id: "fp1",
    title: "فلم فیسٹیول میں مقامی فلموں کو نمایاں کردار",
    excerpt: "مبصرین کا کہنا ہے کہ نئے موضوعات اور کہانی سناریو پر توجہ بڑھی ہے۔",
    image: images.featL,
    href: "#",
  },
  {
    id: "fp2",
    title: "علاقائی سلامتی اجلاس میں مشترکہ حکمت عملی پر اتفاق",
    excerpt: "ذرائع کے مطابق اگلے مرحلے میں عملی اقدامات کیلئے کمیٹیاں تشکیل دی جائیں گی۔",
    image: images.featR,
    href: "#",
  },
];

export const gridFive: Story[] = [
  { id: "f5-1", title: "پانچ کالم گرڈ: پہلی اہم خبر کی سرخی یہاں", image: images.grid5a, href: "#" },
  { id: "f5-2", title: "دوسری خبر: معیشت اور مارکیٹ کے رجحانات", image: images.grid5b, href: "#" },
  { id: "f5-3", title: "تیسری خبر: کھیلوں کی دنیا سے تازہ ترین", image: images.grid5c, href: "#" },
  { id: "f5-4", title: "چوتھی خبر: صحت اور سائنس کے موضوعات", image: images.grid5d, href: "#" },
  { id: "f5-5", title: "پانچویں خبر: ٹیکنالوجی اور جدت", image: images.grid5e, href: "#" },
];

export const gridFourPak: Story[] = [
  { id: "pk4-1", title: "پاکستان: پہلی نمایاں خبر اور تفصیل", image: images.grid5a, href: "#", video: true },
  { id: "pk4-2", title: "دوسری خبر: صوبائی سطح پر اہم اعلان", image: images.grid5b, href: "#" },
  { id: "pk4-3", title: "تیسری خبر: بڑی تصویر کے ساتھ نمایاں کوریج", image: images.pkBig, href: "#" },
];

export const businessLead: Story = {
  id: "biz",
  title:
    "بزنس: مارکیٹ میں اتار چڑھاؤ، ماہرین کا تجزیہ اور سرمایہ کاروں کے لیے مشورے",
  excerpt:
    "حالیہ اعداد و شمار سے پتہ چلتا ہے کہ بعض شعبوں میں ترقی کے امکانات بہتر ہیں۔ تاہم احتیاط برتنا ضروری ہے۔",
  image: images.biz,
  href: "#",
};

export const blogLead: Story = {
  id: "bl",
  title: "بلاگ: روزمرہ زندگی، سوالات اور چھوٹی خوشیوں کی تلاش",
  excerpt:
    "کبھی چھوٹی چیزیں بھی بڑا فرق ڈال دیتی ہیں۔ آج ہم بات کرتے ہیں توازن اور امید کی۔",
  image: images.blog,
  href: "#",
};

export const businessBlogRow: Story[] = [
  { id: "bb1", title: "توانائی کے شعبے میں نئی شراکت داری کا امکان", image: images.row4a, href: "#" },
  { id: "bb2", title: "پالیسی میں تبدیلیوں سے کاروبار پر کیا اثر پڑے گا؟", image: images.row4b, href: "#" },
  { id: "bb3", title: "ماہرین کا مالیاتی منصوبہ بندی پر مفید مشورہ", image: images.row4c, href: "#" },
  { id: "bb4", title: "خاندانی بچت اور سمارٹ خرچ: عملی تجاویز", image: images.row4d, href: "#" },
];

export const footerLinksEn: { label: string; href: string }[] = [
  { label: "Showbiz News in Urdu", href: "#" },
  { label: "Sports News in Urdu", href: "#" },
  { label: "International News in Urdu", href: "#" },
  { label: "Business News in Urdu", href: "#" },
  { label: "Urdu Magazine", href: "#" },
  { label: "Urdu Blogs", href: "#" },
  { label: "English Tribune (demo)", href: "#" },
  { label: "Entertainment Hub", href: "#" },
];

export const footerLinksUr: { label: string; href: string }[] = [
  { label: "صفحہ اول", href: "/" },
  { label: "تازہ ترین", href: "#" },
  { label: "پاکستان", href: "#" },
  { label: "انٹرنیشنل", href: "#" },
  { label: "کھیل", href: "#" },
  { label: "انٹرٹینمنٹ", href: "#" },
  { label: "لائف اسٹائل", href: "#" },
  { label: "ٹاپ ٹرینڈز", href: "#" },
  { label: "صحت", href: "#" },
  { label: "سائنس و ٹیکنالوجی", href: "#" },
  { label: "بلاگ", href: "#" },
  { label: "بزنس", href: "#" },
  { label: "ویڈیوز", href: "#" },
];

export const footerUrBlurb =
  "ڈیلی سپریم اردو میں تازہ ترین خبروں، تجزیوں اور خصوصی رپورٹس فراہم کرتا ہے۔ ہمارا مقصد درست معلومات اور ذمہ دار صحافت ہے۔";

export const footerPolicyLinks: { label: string; href: string }[] = [
  { label: "رابطہ", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "ضابطہ اخلاق", href: "#" },
  { label: "ہمارے بارے میں", href: "#" },
];

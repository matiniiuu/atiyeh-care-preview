export type ProductCategory =
  | "همه محصولات"
  | "پک‌های مراقبتی"
  | "مراقبت پوست"
  | "آرایشی"
  | "مراقبت مو و ابزار زیبایی"
  | "بهداشتی";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, "همه محصولات">;
  price: number;
  originalPrice?: number;
  memberDiscountPercent: number;
  rating: number;
  reviewCount: number;
  skinType: string;
  volume: string;
  badge?: "پرفروش" | "پیشنهاد ویژه" | "جدید";
  image: string;
  shortDesc: string;
  highlights: string[];
  inStock: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "همه محصولات",
  "پک‌های مراقبتی",
  "مراقبت پوست",
  "آرایشی",
  "مراقبت مو و ابزار زیبایی",
  "بهداشتی",
];

export const PRODUCTS: Product[] = [
  {
    id: "daily-skin-pack",
    name: "پک روتین روزانه مراقبت از پوست (۳ عددی)",
    brand: "آتیه‌شاپ × درماپیور",
    category: "پک‌های مراقبتی",
    price: 1680000,
    originalPrice: 1950000,
    memberDiscountPercent: 12,
    rating: 4.9,
    reviewCount: 148,
    skinType: "مناسب انواع پوست",
    volume: "ست کامل ۳ محصول",
    badge: "پرفروش",
    image: "/images/product-daily-pack.png",
    shortDesc:
      "مجموعه کامل شوینده ملایم، سرم آبرسان هیالورونیک اسید و کرم مرطوب‌کننده روزانه برای شادابی و تعادل رطوبت پوست.",
    highlights: [
      "شامل ژل شستشو ۲۰۰ میل، سرم هیالورونیک ۳۰ میل و کرم روز ۵۰ میل",
      "فاقد پارابن، سولفات و الکل خشک‌کننده",
      "تنظیم چربی و آبرسانی عمیق ۲۴ ساعته",
    ],
    inStock: true,
  },
  {
    id: "dry-skin-pack",
    name: "پک تخصصی ترمیم و تغذیه پوست خشک و حساس",
    brand: "بوتانیکا کلینیک",
    category: "پک‌های مراقبتی",
    price: 1890000,
    originalPrice: 2200000,
    memberDiscountPercent: 15,
    rating: 4.8,
    reviewCount: 92,
    skinType: "پوست خشک، دهیدراته و حساس",
    volume: "کرم ۵۰ میل + روغن ۳۰ میل",
    badge: "پیشنهاد ویژه",
    image: "/images/product-dry-skin-pack.png",
    shortDesc:
      "ترکیب غنی سرامید، اسکوالان گیاهی و روغن آرگان خالص جهت بازسازی سد دفاعی پوست و رفع خشکی و پوسته‌ریزی.",
    highlights: [
      "آرام‌بخش فوری قرمزی و کشیدگی پوست",
      "جذب سریع بدون ایجاد حس چربی و سنگینی",
      "مناسب استفاده بعد از فیشال و مراقبت‌های کلینیکی",
    ],
    inStock: true,
  },
  {
    id: "joy-hair-styler",
    name: "برس حالت‌دهنده و سشوار حرفه‌ای Joy مدل Pro",
    brand: "Joy Beauty",
    category: "مراقبت مو و ابزار زیبایی",
    price: 2450000,
    originalPrice: 2790000,
    memberDiscountPercent: 10,
    rating: 4.9,
    reviewCount: 214,
    skinType: "انواع مو (نازک تا ضخیم)",
    volume: "توان ۱۲۰۰ وات + فناوری یون منفی",
    badge: "پرفروش",
    image: "/images/product-hair-styling.png",
    shortDesc:
      "برس حرارتی دوکاره خشک‌کن و حجم‌دهنده با پوشش سرامیکی محافظ ساقه مو، کاهش وزی و درخشندگی طبیعی در چند دقیقه.",
    highlights: [
      "پوشش سرامیکی تورمالین ضد آسیب حرارتی",
      "دارای ۳ سطح دما و سرعت چرخش هوای متوازن",
      "کابل چرخشی ۳۶۰ درجه و طراحی ارگونومیک سبک",
    ],
    inStock: true,
  },
  {
    id: "niacinamide-serum",
    name: "سرم نیاسینامید ۱۰٪ + زینک PCA کنترل‌کننده منافذ",
    brand: "لاروش درم",
    category: "مراقبت پوست",
    price: 890000,
    originalPrice: 1050000,
    memberDiscountPercent: 12,
    rating: 4.8,
    reviewCount: 176,
    skinType: "پوست مختلط، چرب و مستعد جوش",
    volume: "۳۰ میلی‌لیتر",
    badge: "پرفروش",
    image: "/images/product-sunscreen-serum.png",
    shortDesc:
      "فرمولاسیون بالینی برای کاهش ظاهر منافذ باز، متعادل‌سازی ترشح سبوم و یکدست‌سازی بافت و شفافیت پوست.",
    highlights: [
      "کاهش التهاب و لک‌های ناشی از جوش",
      "بافت سبک و ژلی با جذب فوری زیر ضدآفتاب",
      "تست‌شده تحت نظارت متخصصین پوست",
    ],
    inStock: true,
  },
  {
    id: "fluid-sunscreen",
    name: "ضدآفتاب فلوئیدی بی‌رنگ با محافظت کامل SPF50+",
    brand: "سولاریس مد",
    category: "مراقبت پوست",
    price: 780000,
    memberDiscountPercent: 10,
    rating: 4.9,
    reviewCount: 263,
    skinType: "انواع پوست، بدون رد سفیدی",
    volume: "۵۰ میلی‌لیتر",
    badge: "جدید",
    image: "/images/product-sunscreen-serum.png",
    shortDesc:
      "فلوئید فوق‌سبک محافظ در برابر UVA/UVB و نور آبی نمایشگرها، ایده‌آل برای استفاده روزانه و زیر آرایش.",
    highlights: [
      "مقاوم در برابر تعریق و فاقد چربی اضافه",
      "غنی‌شده با ویتامین E و آنتی‌اکسیدان",
      "عدم ایجاد سوزش چشم یا ماسیدگی زیر کرم‌پودر",
    ],
    inStock: true,
  },
  {
    id: "deep-cleansing-kit",
    name: "پک پاکسازی عمقی صورت (فوم شستشو + میسلار تونیک)",
    brand: "آتیه‌شاپ × پیورا",
    category: "بهداشتی",
    price: 1120000,
    originalPrice: 1320000,
    memberDiscountPercent: 12,
    rating: 4.7,
    reviewCount: 84,
    skinType: "مناسب شستشوی روزانه و پاک کردن آرایش",
    volume: "فوم ۱۵۰ میل + تونیک ۲۵۰ میل + پد کتان",
    image: "/images/product-cleansing-kit.png",
    shortDesc:
      "پاکسازی کامل آلودگی‌های شهری و باقی‌مانده آرایش بدون برهم زدن pH طبیعی پوست، همراه با پدهای کتان نرم.",
    highlights: [
      "تنظیم‌کننده pH پوست بدون احساس کشیدگی",
      "حاوی عصاره بابونه و پانتنول تسکین‌دهنده",
      "مناسب پوست‌های حساس دور چشم و لب",
    ],
    inStock: true,
  },
  {
    id: "velvet-lip-blush-set",
    name: "ست آرایشی رژ لب مخملی مات و رژگونه معدنی رزکوارتز",
    brand: "ولوت آتیه",
    category: "آرایشی",
    price: 1340000,
    originalPrice: 1580000,
    memberDiscountPercent: 15,
    rating: 4.9,
    reviewCount: 119,
    skinType: "فرمولاسیون گیاهی بدون سرب",
    volume: "۲ عدد رژ لب + ۱ پالت رژگونه",
    badge: "پیشنهاد ویژه",
    image: "/images/product-cosmetics.png",
    shortDesc:
      "رنگ‌دانه غنی با بافت مخملی سبک و ماندگاری بالا؛ غنی‌شده با روغن جوجوبا و شی‌باتر برای لطافت لب و گونه.",
    highlights: [
      "بدون ایجاد خشکی یا ترک‌خوردگی روی لب",
      "رژگونه ابریشمی با پیگمنت طبیعی و قابل محو شدن",
      "بسته‌بندی لوکس مناسب هدیه و استفاده روزمره",
    ],
    inStock: true,
  },
  {
    id: "ceramide-barrier-cream",
    name: "کرم آبرسان و بازسازی‌کننده سرامید و پپتید",
    brand: "درماکلینیک",
    category: "مراقبت پوست",
    price: 960000,
    memberDiscountPercent: 10,
    rating: 4.8,
    reviewCount: 134,
    skinType: "پوست نرمال تا خشک و آسیب‌دیده",
    volume: "۵۰ میلی‌لیتر",
    image: "/images/product-dry-skin-pack.png",
    shortDesc:
      "ترمیم فوری سد رطوبتی پوست با کمپلکس ۳ نوع سرامید ضروری و پپتیدهای کلاژن‌ساز برای طراوت و نرمی پوست.",
    highlights: [
      "بدون عطر مصنوعی و مناسب پوست‌های واکنش‌پذیر",
      "کمک به کاهش خطوط سطحی ناشی از کم‌آبی",
      "سازگار با روتین‌های حاوی رتینول و اسیدهای ملایم",
    ],
    inStock: true,
  },
  {
    id: "electric-foot-care",
    name: "سوهان برقی شارژی مراقبت پا و پدیکور خانگی",
    brand: "کرپلاس",
    category: "بهداشتی",
    price: 980000,
    originalPrice: 1150000,
    memberDiscountPercent: 10,
    rating: 4.6,
    reviewCount: 67,
    skinType: "پوست ضخیم و پاشنه پا",
    volume: "دارای ۲ سری قابل شستشو + کابل شارژ",
    badge: "جدید",
    image: "/images/product-cleansing-kit.png",
    shortDesc:
      "دستگاه ارگونومیک لایه‌برداری ملایم پاشنه پا با باتری لیتیومی بادوام و سری‌های کریستالی ضدزنگ قابل شستشو.",
    highlights: [
      "۲ سرعت قابل تنظیم برای لایه‌برداری دقیق",
      "طراحی ضدلغزش و ایمن با توقف هوشمند فشار زیاد",
      "شارژ سریع USB و استفاده بی‌سیم تا ۹۰ دقیقه",
    ],
    inStock: true,
  },
  {
    id: "mineral-lip-tint",
    name: "رژ لب ساتین مرطوب‌کننده حاوی ویتامین E",
    brand: "ولوت آتیه",
    category: "آرایشی",
    price: 540000,
    memberDiscountPercent: 12,
    rating: 4.7,
    reviewCount: 95,
    skinType: "مناسب لب‌های خشک و حساس",
    volume: "۴ گرم",
    image: "/images/product-cosmetics.png",
    shortDesc:
      "پوشش ابریشمی یکدست با درخشش طبیعی و ماندگاری بالا بدون احساس چسبندگی، مناسب آرایش روزانه ملایم.",
    highlights: [
      "رنگ رز طبیعی سازگار با انواع تناژ پوستی",
      "دارای فیلتر نرم‌کننده و ویتامین E آنتی‌اکسیدان",
      "تضمین اصالت و دارای لیبل بهداشتی",
    ],
    inStock: true,
  },
];

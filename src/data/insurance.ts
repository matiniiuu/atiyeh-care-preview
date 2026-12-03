export interface PhoneReferral {
  id: string;
  phone: string;
  displayPhone: string;
  department: string;
  specialist: string;
  hours: string;
  isPrimary?: boolean;
  whatsappAvailable?: boolean;
}

export interface CardPlan {
  id: string;
  name: string;
  subtitle: string;
  annualFee: number;
  discountRange: string;
  coverageType: string;
  popular?: boolean;
  vip?: boolean;
  features: string[];
}

export interface PartnerCenter {
  id: string;
  name: string;
  category: "دندانپزشکی" | "پوست و زیبایی" | "پزشک متخصص" | "آزمایشگاه و تصویربرداری" | "داروخانه و سلامت";
  city: "تهران" | "کرج" | "اصفهان" | "شیراز";
  discountPercent: number;
  address: string;
  rating: number;
  verified: boolean;
}

export interface UsageRecord {
  id: string;
  date: string;
  centerName: string;
  category: string;
  service: string;
  originalAmount: number;
  discountPercent: number;
  paidAmount: number;
  savedAmount: number;
  status: "تایید شده" | "تسویه شده" | "در حال بررسی";
  trackingCode: string;
}

export interface InsurancePolicy {
  id: string;
  title: string;
  insurer: string;
  policyNumber: string;
  startDate: string;
  endDate: string;
  coverageCap: string;
  status: "فعال" | "نزدیک به تمدید";
  advisorPhone: string;
}

export interface SubscriberProfile {
  username: string;
  password: string;
  fullName: string;
  nationalCode: string;
  mobile: string;
  memberCode: string;
  cardNumber: string;
  planName: string;
  planTier: "gold" | "diamond";
  issueDate: string;
  expiryDate: string;
  daysRemaining: number;
  coveredMembers: { name: string; relation: string; nationalCode: string }[];
  usageHistory: UsageRecord[];
  insurancePolicies: InsurancePolicy[];
}

export const PHONE_REFERRALS: PhoneReferral[] = [
  {
    id: "sales-main",
    phone: "02133787405",
    displayPhone: "021-33787405",
    department: "واحد صدور کارت تخفیف و مشاوره بیمه",
    specialist: "کارشناسان ثبت‌نام و صدور آنی",
    hours: "شنبه تا چهارشنبه ۹ تا ۱۸ | پنجشنبه‌ها ۹ تا ۱۴",
    isPrimary: true,
  },
  {
    id: "support-centers",
    phone: "02133792854",
    displayPhone: "021-33792854",
    department: "پشتیبانی مشترکین و معرفی مراکز طرف قرارداد",
    specialist: "امور قراردادها و پیگیری سوابق",
    hours: "همه‌روزه ۹ تا ۲۰ (به‌جز ایام تعطیل)",
  },
  {
    id: "fast-mobile",
    phone: "09192397886",
    displayPhone: "0919-239-7886",
    department: "مشاوره فوری تلفنی و ثبت‌نام واتساپ",
    specialist: "پاسخگویی سریع صدور و تمدید",
    hours: "پاسخگویی مستقیم ۸ تا ۲۲",
    whatsappAvailable: true,
  },
];

export const CARD_PLANS: CardPlan[] = [
  {
    id: "silver-individual",
    name: "کارت نقره‌ای",
    subtitle: "مناسب استفاده انفرادی و ویزیت‌های دوره‌ای",
    annualFee: 690000,
    discountRange: "۳۰٪ تا ۴۵٪",
    coverageType: "۱ نفر (انفرادی)",
    features: [
      "تخفیف ۳۰ تا ۴۵ درصدی در کلینیک‌های دندانپزشکی و پزشکی",
      "اعتبار یک‌ساله با دفعات مراجعه نامحدود",
      "قابل استفاده هم‌زمان در کنار بیمه‌های پایه و تکمیلی",
      "دسترسی کامل به میز کار مشترکین و سوابق مراجعات",
    ],
  },
  {
    id: "gold-family",
    name: "کارت طلایی خانوادگی",
    subtitle: "پرطرفدارترین طرح برای پوشش کامل خانواده تا ۴ نفر",
    annualFee: 1180000,
    discountRange: "۳۵٪ تا ۵۵٪",
    coverageType: "تا ۴ عضو خانواده",
    popular: true,
    features: [
      "تخفیف ۳۵ تا ۵۵ درصدی در بیش از ۴۵۰ مرکز درمانی و زیبایی",
      "پوشش تا ۴ نفر از اعضای خانواده با یک اشتراک سالانه",
      "۱۰٪ تخفیف اضافه در فروشگاه محصولات مراقبتی و بهداشتی",
      "اولویت نوبت‌دهی در مراکز دندانپزشکی، آزمایشگاه و جراحی",
    ],
  },
  {
    id: "diamond-vip",
    name: "کارت الماس VIP",
    subtitle: "ویژه خدمات تخصصی زیبایی، ایمپلنت و مشاوره بیمه تکمیلی",
    annualFee: 1850000,
    discountRange: "۴۰٪ تا ۶۰٪",
    coverageType: "تا ۵ نفر + مشاور اختصاصی",
    vip: true,
    features: [
      "حداکثر تخفیف ۴۰ تا ۶۰ درصدی در کلینیک‌های VIP پوست، مو و دندان",
      "۱۵٪ تخفیف ویژه مشترکین در فروشگاه آرایشی و مراقبتی",
      "تخفیف دستمزد پزشکان متخصص جراحی و زیبایی",
      "کارشناس اختصاصی بیمه‌های تکمیلی، خودرو و عمر",
    ],
  },
];

export const PARTNER_CENTERS: PartnerCenter[] = [
  {
    id: "aramis-dental",
    name: "درمانگاه دندانپزشکی تخصصی آرامیس",
    category: "دندانپزشکی",
    city: "تهران",
    discountPercent: 45,
    address: "تهران، خیابان شریعتی، بالاتر از میرداماد، پلاک ۱۲۸",
    rating: 4.9,
    verified: true,
  },
  {
    id: "baran-dental",
    name: "کلینیک دندانپزشکی و ایمپلنت باران",
    category: "دندانپزشکی",
    city: "تهران",
    discountPercent: 50,
    address: "تهران، سعادت‌آباد، میدان کاج، خیابان سرو غربی",
    rating: 4.8,
    verified: true,
  },
  {
    id: "mehr-skin",
    name: "مرکز تخصصی پوست، مو و لیزر مهرآفرین",
    category: "پوست و زیبایی",
    city: "تهران",
    discountPercent: 40,
    address: "تهران، جردن، بلوار ناهید شرقی، پلاک ۳۴",
    rating: 4.8,
    verified: true,
  },
  {
    id: "pars-lab",
    name: "آزمایشگاه تشخیص طبی و پاتوبیولوژی پارس",
    category: "آزمایشگاه و تصویربرداری",
    city: "کرج",
    discountPercent: 35,
    address: "کرج، گوهردشت، خیابان آزادی، نبش پنجم غربی",
    rating: 4.7,
    verified: true,
  },
  {
    id: "raz-clinic",
    name: "کلینیک فوق تخصصی داخلی، دیابت و غدد راز",
    category: "پزشک متخصص",
    city: "تهران",
    discountPercent: 40,
    address: "تهران، بلوار کشاورز، تقاطع کارگر شمالی، طبقه سوم",
    rating: 4.9,
    verified: true,
  },
  {
    id: "noor-beauty",
    name: "کلینیک زیبایی و مراقبت‌های درمانی نور",
    category: "پوست و زیبایی",
    city: "اصفهان",
    discountPercent: 45,
    address: "اصفهان، خیابان چهارباغ بالا، مجتمع پزشکی کوثر",
    rating: 4.7,
    verified: true,
  },
  {
    id: "sina-pharma",
    name: "داروخانه شبانه‌روزی و مراقبت پوست سینا",
    category: "داروخانه و سلامت",
    city: "تهران",
    discountPercent: 30,
    address: "تهران، یوسف‌آباد، خیابان اسدآبادی، نبش بیستم",
    rating: 4.8,
    verified: true,
  },
  {
    id: "hafez-imaging",
    name: "مرکز تصویربرداری و سونوگرافی حافظ",
    category: "آزمایشگاه و تصویربرداری",
    city: "شیراز",
    discountPercent: 35,
    address: "شیراز، خیابان زند، روبه‌روی بیمارستان شهید فقیهی",
    rating: 4.6,
    verified: true,
  },
];

export const DEMO_SUBSCRIBERS: SubscriberProfile[] = [
  {
    username: "ali.rezai",
    password: "123456",
    fullName: "علی رضایی",
    nationalCode: "0018493215",
    mobile: "09123489012",
    memberCode: "ATY-406-8821",
    cardNumber: "6219-8610-4429-1085",
    planName: "کارت طلایی خانوادگی",
    planTier: "gold",
    issueDate: "۱۴۰۵/۰۹/۱۵",
    expiryDate: "۱۴۰۶/۰۹/۱۵",
    daysRemaining: 287,
    coveredMembers: [
      { name: "علی رضایی", relation: "سرپرست خانوار", nationalCode: "0018493215" },
      { name: "مریم کریمی", relation: "همسر", nationalCode: "0021948511" },
      { name: "کیان رضایی", relation: "فرزند", nationalCode: "0459128374" },
    ],
    usageHistory: [
      {
        id: "rec-101",
        date: "۱۴۰۵/۰۹/۱۰",
        centerName: "درمانگاه دندانپزشکی تخصصی آرامیس",
        category: "دندانپزشکی",
        service: "جرم‌گیری، بروساژ و ترمیم کامپوزیت دندان",
        originalAmount: 4200000,
        discountPercent: 45,
        paidAmount: 2310000,
        savedAmount: 1890000,
        status: "تایید شده",
        trackingCode: "AT-984210",
      },
      {
        id: "rec-102",
        date: "۱۴۰۵/۰۸/۲۴",
        centerName: "مرکز تخصصی پوست، مو و لیزر مهرآفرین",
        category: "پوست و زیبایی",
        service: "فیشال درمانی و مشاوره تخصصی مراقبت پوست",
        originalAmount: 2600000,
        discountPercent: 40,
        paidAmount: 1560000,
        savedAmount: 1040000,
        status: "تسویه شده",
        trackingCode: "AT-973104",
      },
      {
        id: "rec-103",
        date: "۱۴۰۵/۰۸/۰۷",
        centerName: "آزمایشگاه تشخیص طبی و پاتوبیولوژی پارس",
        category: "آزمایشگاه و تصویربرداری",
        service: "چکاپ کامل خون، تیروئید و ویتامین D",
        originalAmount: 1950000,
        discountPercent: 35,
        paidAmount: 1267500,
        savedAmount: 682500,
        status: "تسویه شده",
        trackingCode: "AT-961882",
      },
      {
        id: "rec-104",
        date: "۱۴۰۵/۰۷/۱۹",
        centerName: "کلینیک دندانپزشکی و ایمپلنت باران",
        category: "دندانپزشکی",
        service: "عصب‌کشی تخصصی دوکاناله (مریم کریمی)",
        originalAmount: 6800000,
        discountPercent: 50,
        paidAmount: 3400000,
        savedAmount: 3400000,
        status: "تایید شده",
        trackingCode: "AT-948215",
      },
      {
        id: "rec-105",
        date: "۱۴۰۵/۰۶/۲۸",
        centerName: "کلینیک فوق تخصصی داخلی، دیابت و غدد راز",
        category: "پزشک متخصص",
        service: "ویزیت فوق تخصصی غدد و تنظیم رژیم درمانی",
        originalAmount: 950000,
        discountPercent: 40,
        paidAmount: 570000,
        savedAmount: 380000,
        status: "تسویه شده",
        trackingCode: "AT-930471",
      },
      {
        id: "rec-106",
        date: "۱۴۰۵/۰۶/۰۴",
        centerName: "داروخانه شبانه‌روزی و مراقبت پوست سینا",
        category: "داروخانه و سلامت",
        service: "تخفیف اقلام مراقبتی درمانی و مکمل‌های پوستی",
        originalAmount: 1400000,
        discountPercent: 30,
        paidAmount: 980000,
        savedAmount: 420000,
        status: "در حال بررسی",
        trackingCode: "AT-918033",
      },
    ],
    insurancePolicies: [
      {
        id: "pol-1",
        title: "بیمه تکمیلی درمان خانواده (طرح طلایی)",
        insurer: "بیمه آسیا با پوشش مکمل آتیه",
        policyNumber: "INS-405-992841",
        startDate: "۱۴۰۵/۰۱/۱۵",
        endDate: "۱۴۰۶/۰۱/۱۵",
        coverageCap: "۲۵۰ میلیون تومان بستری و جراحی",
        status: "فعال",
        advisorPhone: "021-33787405",
      },
      {
        id: "pol-2",
        title: "بیمه شخص ثالث و بدنه خودرو",
        insurer: "بیمه ایران — کارگزاری آتیه",
        policyNumber: "INS-405-441092",
        startDate: "۱۴۰۴/۱۲/۰۱",
        endDate: "۱۴۰۵/۱۲/۰۱",
        coverageCap: "پوشش کامل خسارت مالی و جانی",
        status: "نزدیک به تمدید",
        advisorPhone: "021-33792854",
      },
      {
        id: "pol-3",
        title: "بیمه عمر و سرمایه‌گذاری آتیه‌ساز",
        insurer: "بیمه سامان",
        policyNumber: "INS-403-118420",
        startDate: "۱۴۰۳/۰۵/۱۰",
        endDate: "۱۴۱۳/۰۵/۱۰",
        coverageCap: "اندوخته تضمینی + پوشش امراض خاص",
        status: "فعال",
        advisorPhone: "0919-239-7886",
      },
    ],
  },
  {
    username: "sara.mohammadi",
    password: "123456",
    fullName: "سارا محمدی",
    nationalCode: "0024819204",
    mobile: "09127745109",
    memberCode: "ATY-406-9140",
    cardNumber: "6219-8610-7741-5520",
    planName: "کارت الماس VIP",
    planTier: "diamond",
    issueDate: "۱۴۰۵/۰۸/۰۱",
    expiryDate: "۱۴۰۶/۰۸/۰۱",
    daysRemaining: 243,
    coveredMembers: [
      { name: "سارا محمدی", relation: "عضو اصلی VIP", nationalCode: "0024819204" },
      { name: "نیما محمدی", relation: "عضو خانواده", nationalCode: "0024819299" },
    ],
    usageHistory: [
      {
        id: "rec-201",
        date: "۱۴۰۵/۰۹/۰۸",
        centerName: "کلینیک زیبایی و مراقبت‌های درمانی نور",
        category: "پوست و زیبایی",
        service: "مزوتراپی جوان‌سازی و پک مراقبت پس از درمان",
        originalAmount: 5500000,
        discountPercent: 55,
        paidAmount: 2475000,
        savedAmount: 3025000,
        status: "تایید شده",
        trackingCode: "AT-991402",
      },
      {
        id: "rec-202",
        date: "۱۴۰۵/۰۸/۱۹",
        centerName: "کلینیک دندانپزشکی و ایمپلنت باران",
        category: "دندانپزشکی",
        service: "بلیچینگ و زیبایی لبخند",
        originalAmount: 7200000,
        discountPercent: 50,
        paidAmount: 3600000,
        savedAmount: 3600000,
        status: "تسویه شده",
        trackingCode: "AT-978510",
      },
      {
        id: "rec-203",
        date: "۱۴۰۵/۰۷/۳۰",
        centerName: "درمانگاه دندانپزشکی تخصصی آرامیس",
        category: "دندانپزشکی",
        service: "معاینه تخصصی و جرم‌گیری دوره شش‌ماهه",
        originalAmount: 1800000,
        discountPercent: 45,
        paidAmount: 990000,
        savedAmount: 810000,
        status: "تسویه شده",
        trackingCode: "AT-956201",
      },
    ],
    insurancePolicies: [
      {
        id: "pol-201",
        title: "بیمه تکمیلی درمان VIP",
        insurer: "بیمه دی — پوشش اختصاصی آتیه",
        policyNumber: "INS-405-774120",
        startDate: "۱۴۰۵/۰۲/۱۰",
        endDate: "۱۴۰۶/۰۲/۱۰",
        coverageCap: "۵۰۰ میلیون تومان خدمات بیمارستانی و کلینیکی",
        status: "فعال",
        advisorPhone: "021-33787405",
      },
    ],
  },
];

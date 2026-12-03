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
  category:
    | "دندانپزشکی"
    | "پوست و زیبایی"
    | "پزشک متخصص"
    | "آزمایشگاه و تصویربرداری"
    | "داروخانه و سلامت";
  city: "تهران" | "کرج" | "اصفهان" | "شیراز";
  discountPercent: number;
  address: string;
  rating: number;
  verified: boolean;
}

export interface PartnerDoctor {
  id: string;
  fullName: string;
  specialty:
    | "دندانپزشک"
    | "پوست، مو و زیبایی"
    | "متخصص عمومی"
    | "زنان و زیبایی"
    | "داخلی و دیابت"
    | "کلیه و مجاری ادراری"
    | "ریوی"
    | "متخصصین VIP";
  subSpecialty: string;
  medicalCode: string;
  city: "تهران" | "کرج" | "اصفهان" | "شیراز";
  clinicName: string;
  address: string;
  schedule: string;
  discountPercent: number;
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
    department: "واحد صدور کارت تخفیف سلامت و مشاوره بیمه",
    specialist: "کارشناسان ثبت‌نام و صدور آنی کارت",
    hours: "شنبه تا چهارشنبه ۹ تا ۱۸ | پنجشنبه‌ها ۹ تا ۱۴",
    isPrimary: true,
  },
  {
    id: "support-centers",
    phone: "02133792854",
    displayPhone: "021-33792854",
    department: "معرفی پزشکان، مراکز طرف قرارداد و پیگیری سوابق",
    specialist: "امور قراردادهای پزشکی و هماهنگی نوبت",
    hours: "همه‌روزه ۹ تا ۲۰ (به‌جز ایام تعطیل)",
  },
  {
    id: "fast-mobile",
    phone: "09192397886",
    displayPhone: "0919-239-7886",
    department: "مشاوره فوری تلفنی، واتساپ و تمدید اشتراک",
    specialist: "پاسخگویی سریع صدور کارت و بیمه‌نامه‌ها",
    hours: "پاسخگویی مستقیم ۸ تا ۲۲",
    whatsappAvailable: true,
  },
];

export const CARD_PLANS: CardPlan[] = [
  {
    id: "silver-individual",
    name: "کارت نقره‌ای",
    subtitle: "مناسب استفاده انفرادی و ویزیت‌های دوره‌ای پزشکان",
    annualFee: 690000,
    discountRange: "۳۰٪ تا ۴۵٪",
    coverageType: "۱ نفر (انفرادی)",
    features: [
      "تخفیف ۳۰ تا ۴۵ درصدی در مطب پزشکان، دندانپزشکی و آزمایشگاه",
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
      "تخفیف ۳۵ تا ۵۵ درصدی نزد بیش از ۴۵۰ پزشک و مرکز طرف قرارداد",
      "پوشش تا ۴ نفر از اعضای خانواده با یک اشتراک سالانه",
      "۱۰٪ تا ۱۵٪ تخفیف اضافه در فروشگاه محصولات لدورا گلوئلا",
      "اولویت نوبت‌دهی در مراکز دندانپزشکی، پوست و جراحی",
    ],
  },
  {
    id: "diamond-vip",
    name: "کارت الماس VIP",
    subtitle: "ویژه متخصصین VIP، خدمات زیبایی و مشاوره بیمه تکمیلی",
    annualFee: 1850000,
    discountRange: "۴۰٪ تا ۶۰٪",
    coverageType: "تا ۵ نفر + مشاور اختصاصی",
    vip: true,
    features: [
      "حداکثر تخفیف ۴۰ تا ۶۰ درصدی در مطب متخصصین VIP و کلینیک‌های زیبایی",
      "۱۵٪ تخفیف ویژه مشترکین در فروشگاه آرایشی و مراقبتی لدورا",
      "تخفیف دستمزد پزشکان جراح، اسلیو معده، ایمپلنت و زیبایی",
      "کارشناس اختصاصی بیمه‌های تکمیلی، خودرو و عمر",
    ],
  },
];

export const PARTNER_DOCTORS: PartnerDoctor[] = [
  {
    id: "dr-kamrani",
    fullName: "دکتر سهراب کامرانی",
    specialty: "دندانپزشک",
    subSpecialty: "جراح دندانپزشک، ایمپلنت و لمینت زیبایی",
    medicalCode: "138420",
    city: "تهران",
    clinicName: "درمانگاه دندانپزشکی تخصصی آرامیس",
    address: "تهران، خیابان شریعتی، بالاتر از میرداماد، پلاک ۱۲۸، طبقه دوم",
    schedule: "شنبه تا چهارشنبه ۱۵ تا ۲۰",
    discountPercent: 45,
  },
  {
    id: "dr-farahani",
    fullName: "دکتر نیلوفر فراهانی",
    specialty: "پوست، مو و زیبایی",
    subSpecialty: "متخصص پوست و مو، لیزر درمانی و مزوتراپی",
    medicalCode: "152904",
    city: "تهران",
    clinicName: "مرکز تخصصی پوست و زیبایی مهرآفرین",
    address: "تهران، جردن، بلوار ناهید شرقی، پلاک ۳۴، واحد ۴",
    schedule: "یکشنبه تا پنجشنبه ۱۱ تا ۱۹",
    discountPercent: 40,
  },
  {
    id: "dr-shafiei",
    fullName: "دکتر امیرحسین شفیعی",
    specialty: "داخلی و دیابت",
    subSpecialty: "فوق تخصص غدد، متابولیسم و کنترل دیابت",
    medicalCode: "119385",
    city: "تهران",
    clinicName: "کلینیک فوق تخصصی راز",
    address: "تهران، بلوار کشاورز، تقاطع کارگر شمالی، ساختمان پزشکان، طبقه ۳",
    schedule: "شنبه، دوشنبه و چهارشنبه ۱۶ تا ۲۰",
    discountPercent: 40,
  },
  {
    id: "dr-azimi",
    fullName: "دکتر مژگان عظیمی",
    specialty: "زنان و زیبایی",
    subSpecialty: "متخصص زنان، زایمان و جراحی‌های ترمیمی زیبایی",
    medicalCode: "144712",
    city: "تهران",
    clinicName: "مرکز پزشکی بانوان پردیس",
    address: "تهران، سعادت‌آباد، میدان کاج، ابتدای سرو غربی، پلاک ۱۹",
    schedule: "شنبه تا چهارشنبه ۱۰ تا ۱۴ و ۱۶ تا ۱۹",
    discountPercent: 45,
  },
  {
    id: "dr-behrouzi",
    fullName: "دکتر کیوان بهروزی",
    specialty: "دندانپزشک",
    subSpecialty: "متخصص درمان ریشه (اندو) و ترمیمی",
    medicalCode: "149830",
    city: "تهران",
    clinicName: "کلینیک دندانپزشکی باران",
    address: "تهران، پیروزی، روبه‌روی مترو نبرد، مجتمع پزشکی باران، طبقه ۱",
    schedule: "همه‌روزه ۹ تا ۲۱",
    discountPercent: 50,
  },
  {
    id: "dr-mokhtari",
    fullName: "دکتر فرهاد مختاری",
    specialty: "کلیه و مجاری ادراری",
    subSpecialty: "فوق تخصص نفرولوژی و درمان بیماری‌های کلیه",
    medicalCode: "108541",
    city: "تهران",
    clinicName: "مجتمع تخصصی شفا",
    address: "تهران، خیابان ولیعصر، بالاتر از پارک ساعی، کوچه ساعی، پلاک ۷",
    schedule: "یکشنبه و سه‌شنبه ۱۵:۳۰ تا ۱۹:۳۰",
    discountPercent: 35,
  },
  {
    id: "dr-rahimi",
    fullName: "دکتر پگاه رحیمی",
    specialty: "ریوی",
    subSpecialty: "فوق تخصص ریه، آلرژی و مراقبت‌های تنفسی",
    medicalCode: "126719",
    city: "کرج",
    clinicName: "کلینیک تخصصی تنفس البرز",
    address: "کرج، گوهردشت، خیابان آزادی، نبش پنجم غربی، ساختمان رازی",
    schedule: "شنبه تا سه‌شنبه ۱۶ تا ۲۰",
    discountPercent: 40,
  },
  {
    id: "dr-rostami",
    fullName: "دکتر بابک رستمی",
    specialty: "متخصصین VIP",
    subSpecialty: "جراح لاپاراسکوپی، اسلیو معده و جراحی چاقی",
    medicalCode: "112408",
    city: "تهران",
    clinicName: "کلینیک جراحی تخصصی آتیه",
    address: "تهران، زعفرانیه، خیابان مقدس اردبیلی، نبش خیابان پسیان، پلاک ۲۲",
    schedule: "دوشنبه و چهارشنبه ۱۷ تا ۲۱ (با هماهنگی تلفنی)",
    discountPercent: 55,
  },
  {
    id: "dr-kiani",
    fullName: "دکتر هومن کیانی",
    specialty: "متخصص عمومی",
    subSpecialty: "پزشک عمومی، چکاپ خانواده و طب پیشگیری",
    medicalCode: "165310",
    city: "کرج",
    clinicName: "درمانگاه شبانه‌روزی مهرگان",
    address: "کرج، مهرشهر، بلوار شهرداری، نبش خیابان ۱۰۵",
    schedule: "همه‌روزه ۸ تا ۲۲",
    discountPercent: 45,
  },
  {
    id: "dr-tavakoli",
    fullName: "دکتر مریم توکلی",
    specialty: "پوست، مو و زیبایی",
    subSpecialty: "پزشک زیبایی، فیشال درمانی و جوانسازی پوست",
    medicalCode: "158922",
    city: "اصفهان",
    clinicName: "کلینیک زیبایی و مراقبت‌های درمانی نور",
    address: "اصفهان، خیابان چهارباغ بالا، مجتمع پزشکی کوثر، طبقه چهارم",
    schedule: "شنبه تا چهارشنبه ۱۰ تا ۱۹",
    discountPercent: 45,
  },
  {
    id: "dr-ghasemi",
    fullName: "دکتر آرش قاسمی",
    specialty: "دندانپزشک",
    subSpecialty: "ارتودنسی و طراحی لبخند دیجیتال",
    medicalCode: "147055",
    city: "اصفهان",
    clinicName: "کلینیک دندانپزشکی سپهر",
    address: "اصفهان، خیابان شیخ صدوق شمالی، نرسیده به چهارراه وکلا، پلاک ۶۱",
    schedule: "یکشنبه تا پنجشنبه ۱۵ تا ۲۰",
    discountPercent: 40,
  },
  {
    id: "dr-saadat",
    fullName: "دکتر نازنین سعادت",
    specialty: "زنان و زیبایی",
    subSpecialty: "متخصص زنان، مراقبت‌های بارداری و لیزر زیبایی",
    medicalCode: "151290",
    city: "شیراز",
    clinicName: "مطب تخصصی حافظ",
    address: "شیراز، خیابان زند، روبه‌روی بیمارستان شهید فقیهی، ساختمان پزشکان پارس",
    schedule: "شنبه تا چهارشنبه ۱۶ تا ۲۰",
    discountPercent: 40,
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
    address: "تهران، پیروزی، روبه‌روی مترو نبرد، مجتمع پزشکی باران",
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
    memberCode: "GLW-406-8821",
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
        centerName: "درمانگاه آرامیس — دکتر سهراب کامرانی",
        category: "دندانپزشکی",
        service: "جرم‌گیری، بروساژ و ترمیم کامپوزیت دندان",
        originalAmount: 4200000,
        discountPercent: 45,
        paidAmount: 2310000,
        savedAmount: 1890000,
        status: "تایید شده",
        trackingCode: "GL-984210",
      },
      {
        id: "rec-102",
        date: "۱۴۰۵/۰۸/۲۴",
        centerName: "مرکز مهرآفرین — دکتر نیلوفر فراهانی",
        category: "پوست و زیبایی",
        service: "فیشال درمانی و مشاوره تخصصی مراقبت پوست",
        originalAmount: 2600000,
        discountPercent: 40,
        paidAmount: 1560000,
        savedAmount: 1040000,
        status: "تسویه شده",
        trackingCode: "GL-973104",
      },
      {
        id: "rec-103",
        date: "۱۴۰۵/۰۸/۰۷",
        centerName: "آزمایشگاه تشخیص طبی و پاتوبیولوژی پارس",
        category: "آزمایشگاه و تصویربرداری",
        service: "چکاپ کامل خون، تیروئید (TSH) و ویتامین D",
        originalAmount: 1950000,
        discountPercent: 35,
        paidAmount: 1267500,
        savedAmount: 682500,
        status: "تسویه شده",
        trackingCode: "GL-961882",
      },
      {
        id: "rec-104",
        date: "۱۴۰۵/۰۷/۱۹",
        centerName: "کلینیک باران — دکتر کیوان بهروزی",
        category: "دندانپزشکی",
        service: "عصب‌کشی تخصصی دوکاناله (مریم کریمی)",
        originalAmount: 6800000,
        discountPercent: 50,
        paidAmount: 3400000,
        savedAmount: 3400000,
        status: "تایید شده",
        trackingCode: "GL-948215",
      },
      {
        id: "rec-105",
        date: "۱۴۰۵/۰۶/۲۸",
        centerName: "کلینیک راز — دکتر امیرحسین شفیعی",
        category: "پزشک متخصص",
        service: "ویزیت فوق تخصصی غدد و تنظیم رژیم درمانی دیابت",
        originalAmount: 950000,
        discountPercent: 40,
        paidAmount: 570000,
        savedAmount: 380000,
        status: "تسویه شده",
        trackingCode: "GL-930471",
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
        trackingCode: "GL-918033",
      },
    ],
    insurancePolicies: [
      {
        id: "pol-1",
        title: "بیمه تکمیلی درمان خانواده (طرح طلایی)",
        insurer: "بیمه آسیا با پوشش مکمل گلوئلا",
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
        insurer: "بیمه ایران — کارگزاری گلوئلا",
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
    memberCode: "GLW-406-9140",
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
        centerName: "کلینیک نور — دکتر مریم توکلی",
        category: "پوست و زیبایی",
        service: "مزوتراپی جوان‌سازی و پک مراقبت پس از درمان",
        originalAmount: 5500000,
        discountPercent: 45,
        paidAmount: 3025000,
        savedAmount: 2475000,
        status: "تایید شده",
        trackingCode: "GL-991402",
      },
      {
        id: "rec-202",
        date: "۱۴۰۵/۰۸/۱۹",
        centerName: "کلینیک باران — دکتر کیوان بهروزی",
        category: "دندانپزشکی",
        service: "بلیچینگ و زیبایی لبخند",
        originalAmount: 7200000,
        discountPercent: 50,
        paidAmount: 3600000,
        savedAmount: 3600000,
        status: "تسویه شده",
        trackingCode: "GL-978510",
      },
      {
        id: "rec-203",
        date: "۱۴۰۵/۰۷/۳۰",
        centerName: "درمانگاه آرامیس — دکتر سهراب کامرانی",
        category: "دندانپزشکی",
        service: "معاینه تخصصی و جرم‌گیری دوره شش‌ماهه",
        originalAmount: 1800000,
        discountPercent: 45,
        paidAmount: 990000,
        savedAmount: 810000,
        status: "تسویه شده",
        trackingCode: "GL-956201",
      },
    ],
    insurancePolicies: [
      {
        id: "pol-201",
        title: "بیمه تکمیلی درمان VIP",
        insurer: "بیمه دی — پوشش اختصاصی گلوئلا",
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

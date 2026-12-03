"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Sparkles,
  ArrowLeft,
  Check,
  Calculator,
  UserCheck,
  LockKeyhole,
  Building2,
  HeartPulse,
  Phone,
  Copy,
  Stethoscope,
  MapPin,
  Send,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DigitalMemberCard } from "@/components/workbench/digital-member-card";
import { ProductCard } from "@/components/shop/product-card";
import { ProductDetailDialog } from "@/components/shop/product-detail-dialog";
import { CARD_PLANS, PARTNER_DOCTORS, PHONE_REFERRALS } from "@/data/insurance";
import { CHANNEL_META, PRODUCTS, type Product } from "@/data/products";
import { useApp } from "@/context/app-context";
import { assetUrl, formatPercent, formatToman, toPersianDigits } from "@/lib/format";

export default function HomePage() {
  const { openPhoneReferral, subscriber, showToast } = useApp();
  const [annualSpendMillion, setAnnualSpendMillion] = useState(18);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = useMemo(() => {
    const picks = [
      "ldora-solid-lipstick-series",
      "ldora-hydrating-cream-120",
      "ldora-viper-face-50",
      "ldora-summer-care-pack",
    ];
    return picks
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, []);

  const featuredDoctors = useMemo(() => PARTNER_DOCTORS.slice(0, 4), []);
  const estimatedAnnualSavings = Math.round(annualSpendMillion * 1_000_000 * 0.45);

  const copyPhone = async (displayPhone: string) => {
    try {
      await navigator.clipboard.writeText(displayPhone);
      showToast(`شماره ${displayPhone} کپی شد.`);
    } catch {
      showToast("امکان کپی خودکار وجود نداشت.");
    }
  };

  return (
    <div className="pb-16">
      {/* Editorial Split Hero */}
      <section className="border-b border-[#EAE0E8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5A246E]/25 bg-[#F7F1F8] px-3.5 py-1.5 text-xs font-semibold text-[#31153D]">
                <span className="size-2 rounded-full bg-[#C29B61]" />
                <span>{CHANNEL_META.slogan}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#1D0D24] leading-[1.3] tracking-tight">
                کارت تخفیف سلامت و پزشکان طرف قرارداد، همراه با دنیای زیبایی لدورا گلوئلا
              </h1>

              <p className="text-sm sm:text-base text-[#5E4B66] leading-8 max-w-xl">
                در <strong className="text-[#31153D]">{CHANNEL_META.brandName}</strong> با کارت تخفیف درمانی نزد پزشکان متخصص و مراکز طرف قرارداد ۳۰ تا ۶۰ درصد تخفیف بگیرید و سوابق خود را در میز کار شخصی ببینید؛ همچنین محصولات گیاهی مراقبت پوست، مو و آرایشی لدورا را با خرید نقدی یا اقساطی تهیه کنید.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => openPhoneReferral("درخواست صدور کارت تخفیف")}
                  className="h-12 px-6 bg-[#31153D] hover:bg-[#5A246E] text-white rounded-xl font-bold gap-2 text-sm"
                >
                  <PhoneCall className="size-4 text-[#C29B61]" />
                  <span>دریافت کارت تخفیف و مشاوره تلفنی</span>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href="/workbench" />}
                  className="h-12 px-5 rounded-xl border-[#DDD0DB] bg-[#FAF7F9] hover:bg-[#F3ECF4] text-[#31153D] font-semibold gap-2 text-sm"
                >
                  <UserCheck className="size-4 text-[#5A246E]" />
                  <span>{subscriber ? "مشاهده میز کار من" : "ورود به میز کار مشترکین"}</span>
                </Button>

                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#5A246E] hover:text-[#31153D] transition-colors"
                >
                  <span>فروشگاه لدورا ({toPersianDigits(PRODUCTS.length)} محصول)</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </div>

              {/* Proof Strip */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#EAE0E8]">
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#31153D] tabular-nums">
                    +{toPersianDigits(450)}
                  </p>
                  <p className="text-xs text-[#5E4B66] mt-0.5">پزشک و مرکز طرف قرارداد</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#31153D] tabular-nums">
                    {toPersianDigits(PRODUCTS.length)} نوع
                  </p>
                  <p className="text-xs text-[#5E4B66] mt-0.5">محصول متنوع لدورا گلوئلا</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#31153D] tabular-nums">
                    ۳۰٪ تا ۶۰٪
                  </p>
                  <p className="text-xs text-[#5E4B66] mt-0.5">تخفیف مراجعات نامحدود</p>
                </div>
              </div>
            </div>

            {/* End Column: Channel Brand Visual Collage + Floating Digital Card */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-3 rounded-3xl border border-[#EAE0E8] bg-[#31153D] p-3.5">
                <div className="col-span-7 overflow-hidden rounded-2xl aspect-[4/4] bg-[#230E2C]">
                  <img
                    src={assetUrl("/images/channel/post-739.jpg")}
                    alt="محصولات تخصصی مراقبت پوست لدورا"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="overflow-hidden rounded-2xl flex-1 bg-[#31153D] border border-[#C29B61]/30">
                    <img
                      src={assetUrl(CHANNEL_META.avatar)}
                      alt={CHANNEL_META.brandEn}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl flex-1 bg-white">
                    <img
                      src={assetUrl("/images/channel/post-1147.jpg")}
                      alt="رژلب‌های بدون سرب لدورا"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Digital Card Preview */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-5 sm:w-[325px]">
                <DigitalMemberCard compact subscriber={subscriber} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Pillar Navigation Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pillar 1 */}
          <Card className="p-6 sm:p-7 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#F3ECF4] text-[#31153D] border-0 font-semibold">
                  بخش اول پلتفرم
                </Badge>
                <div className="size-10 rounded-xl bg-[#31153D] text-[#C29B61] flex items-center justify-center">
                  <HeartPulse className="size-5" />
                </div>
              </div>
              <h2 className="text-xl font-extrabold text-[#1D0D24]">
                بیمه، کارت تخفیف، اسامی پزشکان و میز کار مشترکین
              </h2>
              <p className="text-sm text-[#5E4B66] leading-7">
                دسترسی به لیست پزشکان متخصص و آدرس مطب‌های طرف قرارداد، صدور کارت تخفیف با ارجاع به شماره‌های ثبت‌شده و ورود با نام کاربری و رمز به میز کار جهت مشاهده سوابق مراجعات و بیمه‌نامه‌ها.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={() => openPhoneReferral("تهیه کارت تخفیف و مشاوره بیمه")}
                className="bg-[#31153D] hover:bg-[#5A246E] text-white rounded-xl gap-1.5"
              >
                <PhoneCall className="size-4 text-[#C29B61]" />
                <span>تماس برای تهیه کارت</span>
              </Button>
              <Button
                variant="outline"
                render={<Link href="/insurance#doctors" />}
                className="rounded-xl border-[#DDD0DB]"
              >
                اسامی دکترها و آدرس‌ها
              </Button>
              <Button
                variant="ghost"
                render={<Link href="/workbench" />}
                className="rounded-xl text-[#5A246E] font-semibold"
              >
                ورود به میز کار
              </Button>
            </div>
          </Card>

          {/* Pillar 2 */}
          <Card className="p-6 sm:p-7 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#FDF2F4] text-[#97434E] border border-[#F3CCD0] font-semibold">
                  بخش دوم پلتفرم • LDORA Glowella
                </Badge>
                <div className="size-10 rounded-xl bg-[#FDF2F4] text-[#97434E] border border-[#F3CCD0] flex items-center justify-center">
                  <Sparkles className="size-5" />
                </div>
              </div>
              <h2 className="text-xl font-extrabold text-[#1D0D24]">
                فروشگاه محصولات مراقبتی، بهداشتی و آرایشی لدورا
              </h2>
              <p className="text-sm text-[#5E4B66] leading-7">
                مجموعه کامل {toPersianDigits(PRODUCTS.length)} محصول گیاهی مروارید پنبه‌ریز با تنوع رنگ‌بندی آرایشی، فیلتر مناسب هر نوع پوست و مو، امکان خرید نقدی و اقساطی با تضمین ثبات قیمت و تخفیف مشترکین کارت سلامت.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                render={<Link href="/shop" />}
                className="bg-[#5A246E] hover:bg-[#31153D] text-white rounded-xl gap-1.5"
              >
                <span>ورود به فروشگاه لدورا</span>
                <ArrowLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                render={<Link href="/shop?category=آرایشی بدون سرب" />}
                className="rounded-xl border-[#DDD0DB]"
              >
                آرایشی و رنگ‌بندی‌ها
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Section 1 Spotlight: Doctors Directory Preview + Savings Estimator + Card Plans */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#5A246E]">
              بخش اول • پزشکان طرف قرارداد، کارت تخفیف و بیمه
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D0D24]">
              اسامی پزشکان طرف قرارداد و آدرس مطب‌ها
            </h2>
            <p className="text-sm text-[#5E4B66] max-w-2xl">
              بخشی از پزشکان متخصص و فوق تخصص طرف قرارداد با تعرفه تخفیف‌دار کارت سلامت؛ برای مشاهده تمام پزشکان و جستجو بر اساس شهر و تخصص وارد بخش اول شوید.
            </p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/insurance#doctors" />}
            className="self-start md:self-auto rounded-xl border-[#DDD0DB] gap-1.5"
          >
            <span>لیست کامل پزشکان و آدرس‌ها</span>
            <ArrowLeft className="size-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredDoctors.map((doc) => (
            <Card
              key={doc.id}
              className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className="bg-[#F3ECF4] text-[#31153D] border-0 text-[11px] font-semibold">
                      {doc.specialty}
                    </Badge>
                    <span className="text-[11px] text-[#86748E]">{doc.city}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#1D0D24] flex items-center gap-1.5 pt-0.5">
                    <Stethoscope className="size-4 text-[#5A246E]" />
                    <span>{doc.fullName}</span>
                  </h3>
                  <p className="text-xs text-[#5E4B66]">{doc.subSpecialty}</p>
                </div>
                <Badge className="bg-[#5A246E] text-white border-0 font-bold text-xs shrink-0">
                  {formatPercent(doc.discountPercent)} تخفیف
                </Badge>
              </div>
              <div className="pt-2.5 border-t border-[#EAE0E8] flex items-center justify-between gap-3 text-xs text-[#5E4B66]">
                <span className="flex items-center gap-1.5 line-clamp-1">
                  <MapPin className="size-3.5 text-[#97434E] shrink-0" />
                  <span>{doc.address}</span>
                </span>
                <button
                  type="button"
                  onClick={() => openPhoneReferral(`نوبت ${doc.fullName}`)}
                  className="text-[#5A246E] font-bold hover:underline shrink-0 cursor-pointer"
                >
                  هماهنگی نوبت
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Interactive Savings Calculator */}
        <Card className="p-6 sm:p-7 rounded-2xl border-[#EAE0E8] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-[#31153D]">
                <Calculator className="size-5 text-[#5A246E]" />
                <h3 className="text-base font-bold">محاسبه‌گر تخمینی صرفه‌جویی سالانه با کارت سلامت</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5E4B66]">
                میانگین هزینه سالانه خدمات دندانپزشکی، ویزیت متخصص، آزمایشگاه یا کلینیک پوست خانواده خود را انتخاب کنید:
              </p>
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#5E4B66]">برآورد هزینه درمانی سالانه:</span>
                  <span className="text-sm font-extrabold text-[#31153D] tabular-nums">
                    {formatToman(annualSpendMillion * 1_000_000)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={annualSpendMillion}
                  onChange={(e) => setAnnualSpendMillion(Number(e.target.value))}
                  aria-label="برآورد هزینه سالانه به میلیون تومان"
                  className="w-full accent-[#5A246E] cursor-pointer h-2 rounded-lg bg-[#EAE0E8]"
                />
                <div className="flex justify-between text-[11px] text-[#86748E] tabular-nums">
                  <span>۵ میلیون تومان</span>
                  <span>۳۰ میلیون تومان</span>
                  <span>۶۰ میلیون تومان</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#31153D] p-5 sm:p-6 text-white space-y-3">
              <p className="text-xs text-white/75">صرفه‌جویی تخمینی شما در طول یک سال (میانگین ۴۵٪):</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#C29B61] tabular-nums">
                {formatToman(estimatedAnnualSavings)}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
                <span className="text-[11px] text-white/80">بدون تداخل با بیمه پایه و تکمیلی</span>
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    openPhoneReferral(
                      `مشاوره طرح مناسب (برآورد صرفه‌جویی ${formatToman(estimatedAnnualSavings)})`
                    )
                  }
                  className="bg-[#C29B61] hover:bg-[#d3ad74] text-[#1D0D24] font-bold rounded-lg h-8 text-xs gap-1.5"
                >
                  <PhoneCall className="size-3.5" />
                  <span>تماس و فعال‌سازی</span>
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* 3 Membership Card Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARD_PLANS.map((plan) => (
            <Card
              key={plan.id}
              className={`rounded-2xl p-6 flex flex-col justify-between gap-6 ${
                plan.popular
                  ? "border-[#5A246E] bg-white ring-1 ring-[#5A246E]/20"
                  : "border-[#EAE0E8] bg-white"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#1D0D24]">{plan.name}</h3>
                    <p className="text-xs text-[#5E4B66] mt-1">{plan.subtitle}</p>
                  </div>
                  {plan.popular && (
                    <Badge className="bg-[#5A246E] text-white border-0 shrink-0">محبوب‌ترین</Badge>
                  )}
                  {plan.vip && (
                    <Badge className="bg-[#C29B61] text-[#1D0D24] border-0 shrink-0 font-bold">
                      VIP
                    </Badge>
                  )}
                </div>

                <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-3.5 flex items-baseline justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-[#31153D] tabular-nums">
                      {formatToman(plan.annualFee)}
                    </span>
                    <span className="text-xs text-[#86748E] mr-1">/ سالانه</span>
                  </div>
                  <Badge variant="outline" className="border-[#5A246E]/30 text-[#5A246E] text-xs">
                    تخفیف {plan.discountRange}
                  </Badge>
                </div>

                <ul className="space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-[#5E4B66] leading-6">
                      <Check className="size-4 text-[#5A246E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                type="button"
                onClick={() => openPhoneReferral(`درخواست صدور ${plan.name}`)}
                className={
                  plan.popular
                    ? "w-full h-10 bg-[#5A246E] hover:bg-[#31153D] text-white rounded-xl font-bold gap-2"
                    : "w-full h-10 bg-[#31153D] hover:bg-[#5A246E] text-white rounded-xl font-semibold gap-2"
                }
              >
                <PhoneCall className="size-4" />
                <span>تماس برای تهیه {plan.name}</span>
              </Button>
            </Card>
          ))}
        </div>

        {/* Subscriber Workbench Banner */}
        <Card className="rounded-2xl border-[#EAE0E8] bg-gradient-to-l from-[#31153D] to-[#4A205C] p-6 sm:p-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C29B61]">
                <LockKeyhole className="size-4" />
                <span>میز کار اختصاصی مشترکین</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                قبلاً کارت تخفیف یا بیمه‌نامه تهیه کرده‌اید؟
              </h3>
              <p className="text-sm text-white/80 leading-7">
                با نام کاربری و رمز عبور خود وارد میز کار شخصی شوید تا سوابق کامل مراجعات درمانی، میزان صرفه‌جویی، کدهای رهگیری و وضعیت بیمه‌نامه‌های فعال خود را مشاهده کنید.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                size="lg"
                render={<Link href="/workbench" />}
                className="h-11 px-6 bg-[#C29B61] hover:bg-[#d3ad74] text-[#1D0D24] font-extrabold rounded-xl gap-2"
              >
                <UserCheck className="size-4" />
                <span>{subscriber ? "ورود به میز کار فعال" : "ورود با نام کاربری و رمز"}</span>
              </Button>
              <div className="text-xs text-white/80 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/15">
                حساب آزمایشی: <span dir="ltr" className="font-bold text-white">ali.rezai / 123456</span>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Section 2 Spotlight: L'DORA Glowella Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#97434E]">
              بخش دوم • فروشگاه محصولات گیاهی و معتبر لدورا گلوئلا
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D0D24]">
              محصولات برگزیده مراقبت پوست، مو و آرایشی بدون سرب
            </h2>
            <p className="text-sm text-[#5E4B66] max-w-2xl">
              انتخاب رنگ‌بندی متنوع روی کارت محصول، مناسب هر نوع پوست و مو، با امکان خرید نقدی یا اقساطی.
            </p>
          </div>
          <Button
            render={<Link href="/shop" />}
            className="self-start md:self-auto bg-[#31153D] hover:bg-[#5A246E] text-white rounded-xl gap-1.5"
          >
            <span>مشاهده همه {toPersianDigits(PRODUCTS.length)} محصول لدورا</span>
            <ArrowLeft className="size-4" />
          </Button>
        </div>

        {/* Channel Cash & Installment Terms Bar */}
        <Card className="p-4 rounded-2xl border-[#EAE0E8] bg-[#F7F1F8] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
          <div className="flex items-start gap-2.5 text-[#31153D]">
            <Truck className="size-4 text-[#5A246E] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">شرایط خرید نقدی و اقساطی گلوئلا لدورا</p>
              <p className="text-[#5E4B66] mt-0.5">
                {CHANNEL_META.purchaseTerms.installment} — ارسال به سراسر کشور (رایگان بالای ۱ میلیون تومان)
              </p>
            </div>
          </div>
          <a
            href={CHANNEL_META.telegramOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#DDD0DB] px-3.5 py-2 font-bold text-[#5A246E] hover:bg-[#31153D] hover:text-white transition-colors shrink-0"
          >
            <Send className="size-3.5" />
            <span>مشاوره رایگان در تلگرام ({CHANNEL_META.telegramHandle})</span>
          </a>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(item) => setSelectedProduct(item)}
            />
          ))}
        </div>
      </section>

      {/* Registered Phone Referral Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16">
        <Card className="rounded-2xl border-[#EAE0E8] bg-white p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A246E]">
                <Building2 className="size-4" />
                <span>ارجاع مستقیم به شماره‌های ثبت‌شده مجموعه</span>
              </div>
              <h2 className="text-xl font-extrabold text-[#1D0D24]">
                راه‌های ارتباط و ثبت‌نام تلفنی کارت تخفیف و نوبت پزشکان
              </h2>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => openPhoneReferral("درخواست تماس کارشناس")}
              className="rounded-xl border-[#5A246E]/35 text-[#31153D] hover:bg-[#F3ECF4] gap-2 self-start lg:self-auto"
            >
              <PhoneCall className="size-4 text-[#5A246E]" />
              <span>ثبت شماره برای تماس کارشناس</span>
            </Button>
          </div>

          <Separator className="mb-6" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PHONE_REFERRALS.map((ref) => (
              <div
                key={ref.id}
                className="rounded-xl border border-[#EAE0E8] bg-[#FAF7F9] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#1D0D24]">{ref.department}</p>
                  <p className="text-xs text-[#5E4B66]">{ref.specialist}</p>
                  <p className="text-[11px] text-[#86748E]">{ref.hours}</p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EAE0E8]">
                  <a
                    href={`tel:${ref.phone}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 text-base font-extrabold text-[#31153D] hover:text-[#5A246E] tabular-nums"
                  >
                    <Phone className="size-4 text-[#5A246E]" />
                    <span>{ref.displayPhone}</span>
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => copyPhone(ref.displayPhone)}
                    className="h-8 px-2.5 text-xs text-[#5E4B66] hover:text-[#1D0D24] gap-1"
                  >
                    <Copy className="size-3.5" />
                    <span>کپی</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <ProductDetailDialog
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
      />
    </div>
  );
}

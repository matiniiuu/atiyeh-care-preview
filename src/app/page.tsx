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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DigitalMemberCard } from "@/components/workbench/digital-member-card";
import { ProductCard } from "@/components/shop/product-card";
import { ProductDetailDialog } from "@/components/shop/product-detail-dialog";
import { CARD_PLANS, PHONE_REFERRALS } from "@/data/insurance";
import { PRODUCTS, type Product } from "@/data/products";
import { useApp } from "@/context/app-context";
import { assetUrl, formatToman, toPersianDigits } from "@/lib/format";

export default function HomePage() {
  const { openPhoneReferral, subscriber, showToast } = useApp();
  const [annualSpendMillion, setAnnualSpendMillion] = useState(18);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = useMemo(() => PRODUCTS.slice(0, 4), []);

  // Estimated savings at average 45% partner clinic discount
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
      <section className="border-b border-[#E3EAE7] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Column: Value Proposition & Dual CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#15806B]/25 bg-[#F3FAF7] px-3.5 py-1.5 text-xs font-semibold text-[#0F3D33]">
                <span className="size-2 rounded-full bg-[#15806B]" />
                <span>یکپارچه‌سازی خدمات سلامت، بیمه و فروشگاه مراقبت پوست</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0C1F1B] leading-[1.28] tracking-tight">
                آرامش درمانی با کارت تخفیف سلامت، درخشش روزانه با مراقبت اصیل پوست
              </h1>

              <p className="text-sm sm:text-base text-[#4B635D] leading-8 max-w-xl">
                در <strong className="text-[#0F3D33]">آتیه‌کر</strong> بدون محدودیت و در کنار بیمه‌های پایه و تکمیلی از ۳۰ تا ۶۰ درصد تخفیف مراکز دندانپزشکی، پزشکی و زیبایی بهره‌مند شوید، سوابق خود را در میز کار شخصی ببینید و محصولات مراقبتی و آرایشی را با تعرفه ویژه مشترکین تهیه کنید.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => openPhoneReferral("درخواست صدور کارت تخفیف")}
                  className="h-12 px-6 bg-[#0F3D33] hover:bg-[#15806B] text-white rounded-xl font-bold gap-2 text-sm"
                >
                  <PhoneCall className="size-4 text-[#C8A25A]" />
                  <span>دریافت کارت تخفیف و مشاوره تلفنی</span>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href="/workbench" />}
                  className="h-12 px-5 rounded-xl border-[#D6E0DC] bg-[#F8FAF9] hover:bg-[#E6F2EE] text-[#0F3D33] font-semibold gap-2 text-sm"
                >
                  <UserCheck className="size-4 text-[#15806B]" />
                  <span>{subscriber ? "مشاهده میز کار من" : "ورود به میز کار مشترکین"}</span>
                </Button>

                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#15806B] hover:text-[#0F3D33] transition-colors"
                >
                  <span>ورود به فروشگاه مراقبتی</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </div>

              {/* Trust Proof Strip */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#E3EAE7]">
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#0F3D33] tabular-nums">
                    +{toPersianDigits(450)}
                  </p>
                  <p className="text-xs text-[#4B635D] mt-0.5">مرکز درمانی و زیبایی</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#0F3D33] tabular-nums">
                    ۳۰٪ تا ۶۰٪
                  </p>
                  <p className="text-xs text-[#4B635D] mt-0.5">تخفیف مراجعات نامحدود</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#0F3D33] tabular-nums">
                    {toPersianDigits(100)}٪ اصالت
                  </p>
                  <p className="text-xs text-[#4B635D] mt-0.5">کالای مراقبتی و آرایشی</p>
                </div>
              </div>
            </div>

            {/* End Column: Hero Editorial Visual + Floating Digital Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-[#E3EAE7] bg-[#F1F5F3] aspect-[4/3]">
                <img
                  src={assetUrl("/images/hero-editorial.png")}
                  alt="کارت سلامت آتیه‌کر در کنار محصولات مراقبت پوست"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1F1B]/35 via-transparent to-transparent" />
              </div>

              {/* Floating Digital Card Preview */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 sm:w-[320px]">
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
          <Card className="p-6 sm:p-7 rounded-2xl border-[#E3EAE7] bg-white flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#E6F2EE] text-[#0F3D33] border-0 font-semibold">
                  بخش اول پلتفرم
                </Badge>
                <div className="size-10 rounded-xl bg-[#0F3D33] text-[#C8A25A] flex items-center justify-center">
                  <HeartPulse className="size-5" />
                </div>
              </div>
              <h2 className="text-xl font-extrabold text-[#0C1F1B]">
                بیمه، کارت تخفیف درمان و میز کار مشترکین
              </h2>
              <p className="text-sm text-[#4B635D] leading-7">
                صدور کارت تخفیف سالانه در کنار بیمه‌های پایه و تکمیلی با ارجاع مستقیم به شماره‌های ثبت‌شده؛ به همراه میز کار اختصاصی با نام کاربری و رمز برای مشاهده لحظه‌ای سوابق مراجعات و بیمه‌نامه‌ها.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={() => openPhoneReferral("تهیه کارت تخفیف و مشاوره بیمه")}
                className="bg-[#0F3D33] hover:bg-[#15806B] text-white rounded-xl gap-1.5"
              >
                <PhoneCall className="size-4" />
                <span>تماس برای تهیه کارت</span>
              </Button>
              <Button
                variant="outline"
                render={<Link href="/insurance" />}
                className="rounded-xl border-[#D6E0DC]"
              >
                مشاهده طرح‌ها و مراکز
              </Button>
              <Button
                variant="ghost"
                render={<Link href="/workbench" />}
                className="rounded-xl text-[#15806B] font-semibold"
              >
                ورود به میز کار
              </Button>
            </div>
          </Card>

          {/* Pillar 2 */}
          <Card className="p-6 sm:p-7 rounded-2xl border-[#E3EAE7] bg-white flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#FDF4F6] text-[#B55D6E] border border-[#B55D6E]/20 font-semibold">
                  بخش دوم پلتفرم
                </Badge>
                <div className="size-10 rounded-xl bg-[#FDF4F6] text-[#B55D6E] border border-[#B55D6E]/20 flex items-center justify-center">
                  <Sparkles className="size-5" />
                </div>
              </div>
              <h2 className="text-xl font-extrabold text-[#0C1F1B]">
                فروشگاه محصولات مراقبتی، بهداشتی و آرایشی
              </h2>
              <p className="text-sm text-[#4B635D] leading-7">
                مجموعه منتخب پک‌های روتین پوست، ضدآفتاب و سرم‌های تخصصی، ابزار حالت‌دهنده مو و اقلام آرایشی اصیل با ارسال سریع و ۱۰ تا ۱۵ درصد تخفیف اضافه برای دارندگان کارت سلامت آتیه‌کر.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                render={<Link href="/shop" />}
                className="bg-[#15806B] hover:bg-[#0F3D33] text-white rounded-xl gap-1.5"
              >
                <span>ورود به فروشگاه محصولات</span>
                <ArrowLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                render={<Link href="/shop?category=پک‌های مراقبتی" />}
                className="rounded-xl border-[#D6E0DC]"
              >
                پک‌های مراقبت پوست
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Section 1 Spotlight: Savings Estimator + Card Plans + Workbench */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#15806B]">
              بخش اول • کارت تخفیف سلامت و بیمه
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1F1B]">
              تعرفه‌ها و برآورد صرفه‌جویی سالانه شما
            </h2>
            <p className="text-sm text-[#4B635D] max-w-2xl">
              کارت تخفیف سلامت بدون تداخل با بیمه پایه یا تکمیلی عمل می‌کند و محدودیتی در تعداد مراجعات ندارد. برای تهیه هر طرح، مستقیماً به شماره‌های ثبت‌شده ارجاع داده می‌شوید.
            </p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/insurance" />}
            className="self-start md:self-auto rounded-xl border-[#D6E0DC] gap-1.5"
          >
            <span>لیست کامل مراکز طرف قرارداد</span>
            <ArrowLeft className="size-4" />
          </Button>
        </div>

        {/* Interactive Savings Calculator */}
        <Card className="p-6 sm:p-7 rounded-2xl border-[#E3EAE7] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-[#0F3D33]">
                <Calculator className="size-5 text-[#15806B]" />
                <h3 className="text-base font-bold">محاسبه‌گر تخمینی صرفه‌جویی با آتیه‌کارت</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#4B635D]">
                میانگین هزینه سالانه خدمات دندانپزشکی، ویزیت متخصص، آزمایشگاه یا کلینیک پوست خانواده خود را انتخاب کنید:
              </p>
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#4B635D]">برآورد هزینه درمانی سالانه:</span>
                  <span className="text-sm font-extrabold text-[#0F3D33] tabular-nums">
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
                  className="w-full accent-[#15806B] cursor-pointer h-2 rounded-lg bg-[#E3EAE7]"
                />
                <div className="flex justify-between text-[11px] text-[#738A84] tabular-nums">
                  <span>۵ میلیون تومان</span>
                  <span>۳۰ میلیون تومان</span>
                  <span>۶۰ میلیون تومان</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0F3D33] p-5 sm:p-6 text-white space-y-3">
              <p className="text-xs text-white/75">صرفه‌جویی تخمینی شما در طول یک سال (میانگین ۴۵٪):</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#C8A25A] tabular-nums">
                {formatToman(estimatedAnnualSavings)}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
                <span className="text-[11px] text-white/80">بدون محدودیت دفعات مراجعه</span>
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    openPhoneReferral(
                      `مشاوره طرح مناسب (برآورد صرفه‌جویی ${formatToman(estimatedAnnualSavings)})`
                    )
                  }
                  className="bg-[#C8A25A] hover:bg-[#d8b46e] text-[#0C1F1B] font-bold rounded-lg h-8 text-xs gap-1.5"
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
                  ? "border-[#15806B] bg-white ring-1 ring-[#15806B]/20"
                  : "border-[#E3EAE7] bg-white"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0C1F1B]">{plan.name}</h3>
                    <p className="text-xs text-[#4B635D] mt-1">{plan.subtitle}</p>
                  </div>
                  {plan.popular && (
                    <Badge className="bg-[#15806B] text-white border-0 shrink-0">محبوب‌ترین</Badge>
                  )}
                  {plan.vip && (
                    <Badge className="bg-[#C8A25A] text-[#0C1F1B] border-0 shrink-0 font-bold">
                      VIP
                    </Badge>
                  )}
                </div>

                <div className="rounded-xl bg-[#F8FAF9] border border-[#E3EAE7] p-3.5 flex items-baseline justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-[#0F3D33] tabular-nums">
                      {formatToman(plan.annualFee)}
                    </span>
                    <span className="text-xs text-[#738A84] mr-1">/ سالانه</span>
                  </div>
                  <Badge variant="outline" className="border-[#15806B]/30 text-[#15806B] text-xs">
                    تخفیف {plan.discountRange}
                  </Badge>
                </div>

                <ul className="space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-[#4B635D] leading-6">
                      <Check className="size-4 text-[#15806B] shrink-0 mt-0.5" />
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
                    ? "w-full h-10 bg-[#15806B] hover:bg-[#0F3D33] text-white rounded-xl font-bold gap-2"
                    : "w-full h-10 bg-[#0F3D33] hover:bg-[#15806B] text-white rounded-xl font-semibold gap-2"
                }
              >
                <PhoneCall className="size-4" />
                <span>تماس برای تهیه {plan.name}</span>
              </Button>
            </Card>
          ))}
        </div>

        {/* Subscriber Workbench Promo Banner */}
        <Card className="rounded-2xl border-[#E3EAE7] bg-gradient-to-l from-[#0F3D33] to-[#134B3F] p-6 sm:p-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8A25A]">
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
                className="h-11 px-6 bg-[#C8A25A] hover:bg-[#d8b46e] text-[#0C1F1B] font-extrabold rounded-xl gap-2"
              >
                <UserCheck className="size-4" />
                <span>{subscriber ? "ورود به میز کار فعال" : "ورود با نام کاربری و رمز"}</span>
              </Button>
              <div className="text-xs text-white/75 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/15">
                حساب آزمایشی: <span dir="ltr" className="font-bold text-white">ali.rezai / 123456</span>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Section 2 Spotlight: Skincare, Hygiene & Cosmetics Store */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#B55D6E]">
              بخش دوم • فروشگاه مراقبتی، بهداشتی و آرایشی
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1F1B]">
              پرفروش‌ترین محصولات مراقبت پوست و زیبایی
            </h2>
            <p className="text-sm text-[#4B635D] max-w-2xl">
              پک‌های تخصصی مراقبت روزانه پوست، سرم‌های بالینی، ابزار حالت‌دهنده مو و اقلام آرایشی اصیل با تخفیف ویژه برای اعضای آتیه‌کارت.
            </p>
          </div>
          <Button
            render={<Link href="/shop" />}
            className="self-start md:self-auto bg-[#0F3D33] hover:bg-[#15806B] text-white rounded-xl gap-1.5"
          >
            <span>مشاهده همه {toPersianDigits(PRODUCTS.length)} محصول فروشگاه</span>
            <ArrowLeft className="size-4" />
          </Button>
        </div>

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
        <Card className="rounded-2xl border-[#E3EAE7] bg-white p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15806B]">
                <Building2 className="size-4" />
                <span>ارجاع مستقیم به شماره‌های ثبت‌شده مجموعه</span>
              </div>
              <h2 className="text-xl font-extrabold text-[#0C1F1B]">
                راه‌های ارتباط و ثبت‌نام تلفنی کارت تخفیف و بیمه
              </h2>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => openPhoneReferral("درخواست تماس کارشناس")}
              className="rounded-xl border-[#15806B]/40 text-[#0F3D33] hover:bg-[#E6F2EE] gap-2 self-start lg:self-auto"
            >
              <PhoneCall className="size-4 text-[#15806B]" />
              <span>ثبت شماره برای تماس کارشناس</span>
            </Button>
          </div>

          <Separator className="mb-6" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PHONE_REFERRALS.map((ref) => (
              <div
                key={ref.id}
                className="rounded-xl border border-[#E3EAE7] bg-[#F8FAF9] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0C1F1B]">{ref.department}</p>
                  <p className="text-xs text-[#4B635D]">{ref.specialist}</p>
                  <p className="text-[11px] text-[#738A84]">{ref.hours}</p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E3EAE7]">
                  <a
                    href={`tel:${ref.phone}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 text-base font-extrabold text-[#0F3D33] hover:text-[#15806B] tabular-nums"
                  >
                    <Phone className="size-4 text-[#15806B]" />
                    <span>{ref.displayPhone}</span>
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => copyPhone(ref.displayPhone)}
                    className="h-8 px-2.5 text-xs text-[#4B635D] hover:text-[#0C1F1B] gap-1"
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

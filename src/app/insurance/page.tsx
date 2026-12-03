"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  ShieldCheck,
  Check,
  Search,
  MapPin,
  Star,
  UserCheck,
  Phone,
  Copy,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  CARD_PLANS,
  PARTNER_CENTERS,
  PHONE_REFERRALS,
  type PartnerCenter,
} from "@/data/insurance";
import { useApp } from "@/context/app-context";
import { formatPercent, formatToman, toPersianDigits } from "@/lib/format";

const CATEGORIES: Array<"همه" | PartnerCenter["category"]> = [
  "همه",
  "دندانپزشکی",
  "پوست و زیبایی",
  "پزشک متخصص",
  "آزمایشگاه و تصویربرداری",
  "داروخانه و سلامت",
];

const CITIES: Array<"همه شهرها" | PartnerCenter["city"]> = [
  "همه شهرها",
  "تهران",
  "کرج",
  "اصفهان",
  "شیراز",
];

export default function InsurancePage() {
  const { openPhoneReferral, showToast } = useApp();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("همه");
  const [selectedCity, setSelectedCity] = useState<(typeof CITIES)[number]>("همه شهرها");

  const filteredCenters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTNER_CENTERS.filter((center) => {
      const matchesCat = selectedCategory === "همه" || center.category === selectedCategory;
      const matchesCity = selectedCity === "همه شهرها" || center.city === selectedCity;
      const matchesQuery =
        !q ||
        center.name.toLowerCase().includes(q) ||
        center.address.toLowerCase().includes(q) ||
        center.category.toLowerCase().includes(q);
      return matchesCat && matchesCity && matchesQuery;
    });
  }, [query, selectedCategory, selectedCity]);

  const handleCopy = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      showToast(`شماره ${num} کپی شد.`);
    } catch {
      showToast("امکان کپی خودکار وجود نداشت.");
    }
  };

  return (
    <div className="pb-16">
      {/* Page Hero */}
      <section className="border-b border-[#E3EAE7] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-3xl space-y-4">
            <Badge className="bg-[#E6F2EE] text-[#0F3D33] border-0 font-semibold">
              بخش اول • بیمه و کارت تخفیف سلامت آتیه‌کر
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0C1F1B] leading-[1.3]">
              کارت تخفیف درمانی و مشاوره بیمه‌ای با پوشش نامحدود سالانه
            </h1>
            <p className="text-sm sm:text-base text-[#4B635D] leading-8">
              آتیه‌کارت یک کارت اشتراکی تخفیف درمان و زیبایی است که بدون هیچ تداخلی در کنار بیمه‌های پایه (تامین اجتماعی، سلامت) و بیمه‌های تکمیلی قابل استفاده است. متقاضیان دریافت کارت یا مشاوره بیمه مستقیماً به شماره‌های ثبت‌شده مجموعه ارجاع داده می‌شوند.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="button"
                size="lg"
                onClick={() => openPhoneReferral("درخواست صدور کارت تخفیف")}
                className="h-11 px-6 bg-[#0F3D33] hover:bg-[#15806B] text-white rounded-xl font-bold gap-2"
              >
                <PhoneCall className="size-4 text-[#C8A25A]" />
                <span>مشاهده شماره‌های ثبت‌شده و دریافت کارت</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                render={<Link href="/workbench" />}
                className="h-11 px-5 rounded-xl border-[#D6E0DC] gap-2"
              >
                <UserCheck className="size-4 text-[#15806B]" />
                <span>ورود مشترکین و مشاهده سوابق</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-[#0C1F1B]">طرح‌های کارت تخفیف سلامت</h2>
          <p className="text-sm text-[#4B635D]">
            طرح مورد نظر را انتخاب کنید تا کارشناسان ثبت‌شده صدور، کارت شما را به‌صورت آنی فعال کنند.
          </p>
        </div>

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
                    <Badge className="bg-[#15806B] text-white border-0">پرفروش</Badge>
                  )}
                  {plan.vip && (
                    <Badge className="bg-[#C8A25A] text-[#0C1F1B] border-0 font-bold">VIP</Badge>
                  )}
                </div>

                <div className="rounded-xl bg-[#F8FAF9] border border-[#E3EAE7] p-4 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-extrabold text-[#0F3D33] tabular-nums">
                      {formatToman(plan.annualFee)}
                    </span>
                    <span className="text-xs text-[#738A84]">اعتبار یک‌ساله</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#4B635D] pt-1">
                    <span>پوشش: {plan.coverageType}</span>
                    <span className="font-bold text-[#15806B]">تخفیف {plan.discountRange}</span>
                  </div>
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
                onClick={() => openPhoneReferral(`تهیه ${plan.name}`)}
                className="w-full h-10 bg-[#0F3D33] hover:bg-[#15806B] text-white rounded-xl font-semibold gap-2"
              >
                <PhoneCall className="size-4" />
                <span>ارجاع به شماره صدور کارت</span>
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* 3-Step Issuance Process (True Sequence) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-2xl border border-[#E3EAE7] bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#0C1F1B]">مراحل دریافت و فعال‌سازی کارت</h2>
            <p className="text-xs sm:text-sm text-[#4B635D]">
              از تماس با شماره‌های ثبت‌شده تا مشاهده سوابق در میز کار شخصی
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl bg-[#F8FAF9] border border-[#E3EAE7] p-5 space-y-2">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#0F3D33] text-[#C8A25A] text-sm font-extrabold tabular-nums">
                ۱
              </span>
              <h3 className="text-sm font-bold text-[#0C1F1B]">تماس با شماره‌های ثبت‌شده</h3>
              <p className="text-xs text-[#4B635D] leading-6">
                با یکی از شماره‌های رسمی صدور تماس بگیرید یا درخواست تماس ثبت کنید تا کارشناس مناسب‌ترین طرح یا بیمه‌نامه را معرفی کند.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAF9] border border-[#E3EAE7] p-5 space-y-2">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#0F3D33] text-[#C8A25A] text-sm font-extrabold tabular-nums">
                ۲
              </span>
              <h3 className="text-sm font-bold text-[#0C1F1B]">صدور کارت و دریافت نام کاربری</h3>
              <p className="text-xs text-[#4B635D] leading-6">
                پس از ثبت اطلاعات متقاضی و اعضای تحت پوشش، کارت دیجیتال فعال شده و نام کاربری و رمز ورود به میز کار برای شما ارسال می‌شود.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAF9] border border-[#E3EAE7] p-5 space-y-2">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#0F3D33] text-[#C8A25A] text-sm font-extrabold tabular-nums">
                ۳
              </span>
              <h3 className="text-sm font-bold text-[#0C1F1B]">استفاده نامحدود و پیگیری سوابق</h3>
              <p className="text-xs text-[#4B635D] leading-6">
                در هر مراجعه به مراکز طرف قرارداد از تخفیف آنی بهره‌مند شوید و تمام رسیدها و صرفه‌جویی‌ها را در میز کار مشترکین ببینید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Centers Directory */}
      <section id="centers" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-[#0C1F1B]">
              بخشی از مراکز درمانی و زیبایی طرف قرارداد
            </h2>
            <p className="text-sm text-[#4B635D]">
              جستجو بر اساس نام مرکز، شهر یا تخصص درمانی
            </p>
          </div>
          <span className="text-xs font-semibold text-[#4B635D] tabular-nums">
            نمایش {toPersianDigits(filteredCenters.length)} مرکز تاییدشده
          </span>
        </div>

        <Card className="p-4 rounded-2xl border-[#E3EAE7] bg-white space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="size-4 text-[#738A84] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی نام کلینیک، دندانپزشکی یا خیابان..."
                className="pr-9 h-10 bg-[#F8FAF9]"
              />
            </div>
            <div className="md:col-span-6 flex flex-wrap items-center gap-1.5">
              {CITIES.map((city) => (
                <Button
                  key={city}
                  type="button"
                  size="sm"
                  variant={selectedCity === city ? "default" : "outline"}
                  onClick={() => setSelectedCity(city)}
                  className={
                    selectedCity === city
                      ? "bg-[#0F3D33] text-white h-9 rounded-lg"
                      : "border-[#D6E0DC] text-[#4B635D] h-9 rounded-lg"
                  }
                >
                  {city}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#E6F2EE] text-[#0F3D33] font-bold border border-[#15806B]/30"
                    : "bg-[#F8FAF9] text-[#4B635D] border border-[#E3EAE7] hover:bg-[#EDF3F0]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Card>

        {filteredCenters.length === 0 ? (
          <Card className="p-10 text-center rounded-2xl border-[#E3EAE7] bg-white space-y-2">
            <p className="font-bold text-sm text-[#0C1F1B]">مرکزی با این مشخصات یافت نشد</p>
            <p className="text-xs text-[#738A84]">
              عبارت جستجو یا فیلتر شهر و تخصص را تغییر دهید.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCenters.map((center) => (
              <Card
                key={center.id}
                className="p-5 rounded-2xl border-[#E3EAE7] bg-white flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="border-[#D6E0DC] text-[#0F3D33] text-[11px]">
                        {center.category}
                      </Badge>
                      <Badge variant="secondary" className="bg-[#F1F5F3] text-[#4B635D] text-[11px]">
                        {center.city}
                      </Badge>
                    </div>
                    <h3 className="text-base font-bold text-[#0C1F1B] pt-1">{center.name}</h3>
                  </div>

                  <Badge className="bg-[#15806B] text-white border-0 font-bold text-xs shrink-0 px-2.5 py-1">
                    {formatPercent(center.discountPercent)} تخفیف
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E3EAE7] text-xs text-[#4B635D]">
                  <span className="flex items-center gap-1.5 line-clamp-1">
                    <MapPin className="size-3.5 text-[#15806B] shrink-0" />
                    <span>{center.address}</span>
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[#0C1F1B] shrink-0 tabular-nums">
                    <Star className="size-3.5 fill-[#C8A25A] text-[#C8A25A]" />
                    {toPersianDigits(center.rating)}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Registered Phone Numbers Dedicated Block */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14">
        <Card className="rounded-2xl border-[#15806B]/30 bg-[#F3FAF7] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-[#0F3D33]">
            <ShieldCheck className="size-5 text-[#15806B]" />
            <h2 className="text-lg sm:text-xl font-extrabold">
              شماره‌های رسمی ثبت‌شده برای صدور کارت و مشاوره بیمه
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PHONE_REFERRALS.map((ref) => (
              <div
                key={ref.id}
                className="rounded-xl bg-white border border-[#E3EAE7] p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#0C1F1B]">{ref.department}</p>
                  <p className="text-xs text-[#4B635D]">{ref.specialist}</p>
                  <p className="text-[11px] text-[#738A84] flex items-center gap-1">
                    <Clock className="size-3" />
                    <span>{ref.hours}</span>
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E3EAE7]">
                  <a
                    href={`tel:${ref.phone}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D33] px-3 py-1.5 text-sm font-bold text-white tabular-nums hover:bg-[#15806B] transition-colors"
                  >
                    <Phone className="size-3.5" />
                    <span>{ref.displayPhone}</span>
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(ref.displayPhone)}
                    className="h-8 gap-1 text-xs text-[#4B635D]"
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
    </div>
  );
}

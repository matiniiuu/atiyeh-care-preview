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
  Stethoscope,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CARD_PLANS,
  PARTNER_CENTERS,
  PARTNER_DOCTORS,
  PHONE_REFERRALS,
  type PartnerCenter,
  type PartnerDoctor,
} from "@/data/insurance";
import { useApp } from "@/context/app-context";
import { formatPercent, formatToman, toPersianDigits } from "@/lib/format";

const DOCTOR_SPECIALTIES: Array<"همه تخصص‌ها" | PartnerDoctor["specialty"]> = [
  "همه تخصص‌ها",
  "دندانپزشک",
  "پوست، مو و زیبایی",
  "متخصص عمومی",
  "زنان و زیبایی",
  "داخلی و دیابت",
  "کلیه و مجاری ادراری",
  "ریوی",
  "متخصصین VIP",
];

const CENTER_CATEGORIES: Array<"همه" | PartnerCenter["category"]> = [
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

  // Doctors directory filters
  const [doctorQuery, setDoctorQuery] = useState("");
  const [doctorSpecialty, setDoctorSpecialty] =
    useState<(typeof DOCTOR_SPECIALTIES)[number]>("همه تخصص‌ها");
  const [doctorCity, setDoctorCity] = useState<(typeof CITIES)[number]>("همه شهرها");

  // Centers directory filters
  const [centerQuery, setCenterQuery] = useState("");
  const [centerCategory, setCenterCategory] = useState<(typeof CENTER_CATEGORIES)[number]>("همه");
  const [centerCity, setCenterCity] = useState<(typeof CITIES)[number]>("همه شهرها");

  const filteredDoctors = useMemo(() => {
    const q = doctorQuery.trim().toLowerCase();
    return PARTNER_DOCTORS.filter((doc) => {
      const specOk = doctorSpecialty === "همه تخصص‌ها" || doc.specialty === doctorSpecialty;
      const cityOk = doctorCity === "همه شهرها" || doc.city === doctorCity;
      const qOk =
        !q ||
        doc.fullName.toLowerCase().includes(q) ||
        doc.subSpecialty.toLowerCase().includes(q) ||
        doc.address.toLowerCase().includes(q) ||
        doc.clinicName.toLowerCase().includes(q);
      return specOk && cityOk && qOk;
    });
  }, [doctorQuery, doctorSpecialty, doctorCity]);

  const filteredCenters = useMemo(() => {
    const q = centerQuery.trim().toLowerCase();
    return PARTNER_CENTERS.filter((center) => {
      const matchesCat = centerCategory === "همه" || center.category === centerCategory;
      const matchesCity = centerCity === "همه شهرها" || center.city === centerCity;
      const matchesQuery =
        !q ||
        center.name.toLowerCase().includes(q) ||
        center.address.toLowerCase().includes(q) ||
        center.category.toLowerCase().includes(q);
      return matchesCat && matchesCity && matchesQuery;
    });
  }, [centerQuery, centerCategory, centerCity]);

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
      <section className="border-b border-[#EAE0E8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-3xl space-y-4">
            <Badge className="bg-[#F3ECF4] text-[#31153D] border-0 font-semibold">
              بخش اول • کارت تخفیف سلامت، پزشکان طرف قرارداد و بیمه
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D0D24] leading-[1.3]">
              کارت تخفیف درمانی، لیست پزشکان و آدرس مطب‌های طرف قرارداد
            </h1>
            <p className="text-sm sm:text-base text-[#5E4B66] leading-8">
              کارت سلامت گلوئلا بدون تداخل با بیمه‌های پایه و تکمیلی، امکان استفاده از تخفیف‌های ۳۰ تا ۶۰ درصدی را در مطب پزشکان متخصص و کلینیک‌ها فراهم می‌کند. متقاضیان دریافت کارت مستقیماً به شماره‌های ثبت‌شده ارجاع داده می‌شوند.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="button"
                size="lg"
                onClick={() => openPhoneReferral("درخواست صدور کارت تخفیف")}
                className="h-11 px-6 bg-[#31153D] hover:bg-[#5A246E] text-white rounded-xl font-bold gap-2"
              >
                <PhoneCall className="size-4 text-[#C29B61]" />
                <span>مشاهده شماره‌های ثبت‌شده و دریافت کارت</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                render={<Link href="/workbench" />}
                className="h-11 px-5 rounded-xl border-[#DDD0DB] gap-2"
              >
                <UserCheck className="size-4 text-[#5A246E]" />
                <span>ورود مشترکین و مشاهده سوابق</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Doctors & Centers Directory (Client Requirement: اسامی دکترها و آدرس‌ها) */}
      <section id="doctors" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#5A246E]">بانک اطلاعاتی پزشکان و کلینیک‌ها</span>
            <h2 className="text-2xl font-extrabold text-[#1D0D24]">
              اسامی پزشکان طرف قرارداد و آدرس مطب‌ها
            </h2>
            <p className="text-sm text-[#5E4B66]">
              جستجو بر اساس نام پزشک، تخصص، شهر یا آدرس مطب
            </p>
          </div>
        </div>

        <Tabs defaultValue="doctors" className="space-y-5">
          <TabsList className="bg-white border border-[#EAE0E8] p-1 rounded-xl h-auto flex-wrap">
            <TabsTrigger
              value="doctors"
              className="rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold gap-1.5 data-[state=active]:bg-[#31153D] data-[state=active]:text-white"
            >
              <Stethoscope className="size-4" />
              <span>اسامی پزشکان و آدرس مطب‌ها ({toPersianDigits(PARTNER_DOCTORS.length)})</span>
            </TabsTrigger>
            <TabsTrigger
              value="centers"
              id="centers"
              className="rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold gap-1.5 data-[state=active]:bg-[#31153D] data-[state=active]:text-white"
            >
              <Building2 className="size-4" />
              <span>مراکز درمانی و کلینیک‌ها ({toPersianDigits(PARTNER_CENTERS.length)})</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Partner Doctors + Addresses */}
          <TabsContent value="doctors" className="space-y-5">
            <Card className="p-4 rounded-2xl border-[#EAE0E8] bg-white space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <Search className="size-4 text-[#86748E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    value={doctorQuery}
                    onChange={(e) => setDoctorQuery(e.target.value)}
                    placeholder="جستجوی نام پزشک، خیابان، محله یا نام مطب..."
                    className="pr-9 h-10 bg-[#FAF7F9]"
                  />
                </div>
                <div className="md:col-span-6 flex flex-wrap items-center gap-1.5">
                  {CITIES.map((city) => (
                    <Button
                      key={city}
                      type="button"
                      size="sm"
                      variant={doctorCity === city ? "default" : "outline"}
                      onClick={() => setDoctorCity(city)}
                      className={
                        doctorCity === city
                          ? "bg-[#31153D] text-white h-9 rounded-lg"
                          : "border-[#DDD0DB] text-[#5E4B66] h-9 rounded-lg"
                      }
                    >
                      {city}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {DOCTOR_SPECIALTIES.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => setDoctorSpecialty(spec)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      doctorSpecialty === spec
                        ? "bg-[#F3ECF4] text-[#31153D] font-bold border border-[#5A246E]/35"
                        : "bg-[#FAF7F9] text-[#5E4B66] border border-[#EAE0E8] hover:bg-[#EFE4F1]"
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </Card>

            {filteredDoctors.length === 0 ? (
              <Card className="p-10 text-center rounded-2xl border-[#EAE0E8] bg-white space-y-2">
                <p className="font-bold text-sm text-[#1D0D24]">پزشکی با این مشخصات یافت نشد</p>
                <p className="text-xs text-[#86748E]">
                  عبارت جستجو یا فیلتر شهر و تخصص را تغییر دهید.
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDoctors.map((doc) => (
                  <Card
                    key={doc.id}
                    className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge className="bg-[#F3ECF4] text-[#31153D] border-0 text-[11px] font-semibold">
                            {doc.specialty}
                          </Badge>
                          <Badge variant="outline" className="border-[#DDD0DB] text-[#5E4B66] text-[11px]">
                            {doc.city}
                          </Badge>
                          <span className="text-[11px] text-[#86748E] tabular-nums">
                            نظام پزشکی:{" "}
                            <span dir="ltr" className="font-semibold">
                              {doc.medicalCode}
                            </span>
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-[#1D0D24] pt-1">
                          {doc.fullName}
                        </h3>
                        <p className="text-xs text-[#5E4B66]">{doc.subSpecialty}</p>
                        <p className="text-xs font-semibold text-[#5A246E]">{doc.clinicName}</p>
                      </div>

                      <Badge className="bg-[#5A246E] text-white border-0 font-bold text-xs shrink-0 px-2.5 py-1">
                        {formatPercent(doc.discountPercent)} تخفیف
                      </Badge>
                    </div>

                    <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-3 space-y-2 text-xs text-[#5E4B66]">
                      <div className="flex items-start gap-2">
                        <MapPin className="size-4 text-[#97434E] shrink-0 mt-0.5" />
                        <span className="leading-5">{doc.address}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#EAE0E8]">
                        <span className="flex items-center gap-1.5 text-[11px] text-[#86748E]">
                          <Clock className="size-3.5" />
                          <span>{doc.schedule}</span>
                        </span>
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => openPhoneReferral(`نوبت و استعلام ${doc.fullName}`)}
                          className="h-8 px-3 bg-[#31153D] hover:bg-[#5A246E] text-white rounded-lg text-xs gap-1.5"
                        >
                          <PhoneCall className="size-3.5 text-[#C29B61]" />
                          <span>تماس و هماهنگی نوبت</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Tab 2: Partner Centers */}
          <TabsContent value="centers" className="space-y-5">
            <Card className="p-4 rounded-2xl border-[#EAE0E8] bg-white space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <Search className="size-4 text-[#86748E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    value={centerQuery}
                    onChange={(e) => setCenterQuery(e.target.value)}
                    placeholder="جستجوی نام کلینیک، دندانپزشکی یا خیابان..."
                    className="pr-9 h-10 bg-[#FAF7F9]"
                  />
                </div>
                <div className="md:col-span-6 flex flex-wrap items-center gap-1.5">
                  {CITIES.map((city) => (
                    <Button
                      key={city}
                      type="button"
                      size="sm"
                      variant={centerCity === city ? "default" : "outline"}
                      onClick={() => setCenterCity(city)}
                      className={
                        centerCity === city
                          ? "bg-[#31153D] text-white h-9 rounded-lg"
                          : "border-[#DDD0DB] text-[#5E4B66] h-9 rounded-lg"
                      }
                    >
                      {city}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {CENTER_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCenterCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      centerCategory === cat
                        ? "bg-[#F3ECF4] text-[#31153D] font-bold border border-[#5A246E]/30"
                        : "bg-[#FAF7F9] text-[#5E4B66] border border-[#EAE0E8] hover:bg-[#EFE4F1]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </Card>

            {filteredCenters.length === 0 ? (
              <Card className="p-10 text-center rounded-2xl border-[#EAE0E8] bg-white space-y-2">
                <p className="font-bold text-sm text-[#1D0D24]">مرکزی با این مشخصات یافت نشد</p>
                <p className="text-xs text-[#86748E]">
                  عبارت جستجو یا فیلتر شهر و تخصص را تغییر دهید.
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCenters.map((center) => (
                  <Card
                    key={center.id}
                    className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="border-[#DDD0DB] text-[#31153D] text-[11px]">
                            {center.category}
                          </Badge>
                          <Badge variant="secondary" className="bg-[#F3ECF4] text-[#5E4B66] text-[11px]">
                            {center.city}
                          </Badge>
                        </div>
                        <h3 className="text-base font-bold text-[#1D0D24] pt-1">{center.name}</h3>
                      </div>

                      <Badge className="bg-[#5A246E] text-white border-0 font-bold text-xs shrink-0 px-2.5 py-1">
                        {formatPercent(center.discountPercent)} تخفیف
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EAE0E8] text-xs text-[#5E4B66]">
                      <span className="flex items-center gap-1.5 line-clamp-1">
                        <MapPin className="size-3.5 text-[#97434E] shrink-0" />
                        <span>{center.address}</span>
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-[#1D0D24] shrink-0 tabular-nums">
                        <Star className="size-3.5 fill-[#C29B61] text-[#C29B61]" />
                        {toPersianDigits(center.rating)}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </section>

      {/* Plans Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-[#1D0D24]">طرح‌های کارت تخفیف سلامت</h2>
          <p className="text-sm text-[#5E4B66]">
            طرح مورد نظر را انتخاب کنید تا کارشناسان ثبت‌شده صدور، کارت شما را به‌صورت آنی فعال کنند.
          </p>
        </div>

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
                    <Badge className="bg-[#5A246E] text-white border-0">پرفروش</Badge>
                  )}
                  {plan.vip && (
                    <Badge className="bg-[#C29B61] text-[#1D0D24] border-0 font-bold">VIP</Badge>
                  )}
                </div>

                <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-4 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-extrabold text-[#31153D] tabular-nums">
                      {formatToman(plan.annualFee)}
                    </span>
                    <span className="text-xs text-[#86748E]">اعتبار یک‌ساله</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#5E4B66] pt-1">
                    <span>پوشش: {plan.coverageType}</span>
                    <span className="font-bold text-[#5A246E]">تخفیف {plan.discountRange}</span>
                  </div>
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
                onClick={() => openPhoneReferral(`تهیه ${plan.name}`)}
                className="w-full h-10 bg-[#31153D] hover:bg-[#5A246E] text-white rounded-xl font-semibold gap-2"
              >
                <PhoneCall className="size-4" />
                <span>ارجاع به شماره صدور کارت</span>
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* 3-Step Issuance Process */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-2xl border border-[#EAE0E8] bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#1D0D24]">مراحل دریافت و فعال‌سازی کارت</h2>
            <p className="text-xs sm:text-sm text-[#5E4B66]">
              از تماس با شماره‌های ثبت‌شده تا مراجعه به پزشکان و مشاهده سوابق در میز کار شخصی
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-5 space-y-2">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#31153D] text-[#C29B61] text-sm font-extrabold tabular-nums">
                ۱
              </span>
              <h3 className="text-sm font-bold text-[#1D0D24]">تماس با شماره‌های ثبت‌شده</h3>
              <p className="text-xs text-[#5E4B66] leading-6">
                با یکی از شماره‌های رسمی صدور تماس بگیرید تا کارشناس مناسب‌ترین طرح یا بیمه‌نامه را متناسب با نیاز خانواده معرفی کند.
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-5 space-y-2">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#31153D] text-[#C29B61] text-sm font-extrabold tabular-nums">
                ۲
              </span>
              <h3 className="text-sm font-bold text-[#1D0D24]">صدور کارت و دریافت نام کاربری</h3>
              <p className="text-xs text-[#5E4B66] leading-6">
                پس از ثبت اطلاعات متقاضی و اعضای تحت پوشش، کارت دیجیتال فعال شده و نام کاربری و رمز ورود به میز کار ارسال می‌شود.
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-5 space-y-2">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#31153D] text-[#C29B61] text-sm font-extrabold tabular-nums">
                ۳
              </span>
              <h3 className="text-sm font-bold text-[#1D0D24]">مراجعه به پزشکان و پیگیری سوابق</h3>
              <p className="text-xs text-[#5E4B66] leading-6">
                در هر مراجعه به مطب پزشکان و کلینیک‌های طرف قرارداد از تخفیف آنی بهره‌مند شوید و سوابق را در میز کار ببینید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registered Phone Numbers Dedicated Block */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14">
        <Card className="rounded-2xl border-[#5A246E]/30 bg-[#F7F1F8] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-[#31153D]">
            <ShieldCheck className="size-5 text-[#5A246E]" />
            <h2 className="text-lg sm:text-xl font-extrabold">
              شماره‌های رسمی ثبت‌شده برای صدور کارت، نوبت پزشکان و مشاوره بیمه
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PHONE_REFERRALS.map((ref) => (
              <div
                key={ref.id}
                className="rounded-xl bg-white border border-[#EAE0E8] p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#1D0D24]">{ref.department}</p>
                  <p className="text-xs text-[#5E4B66]">{ref.specialist}</p>
                  <p className="text-[11px] text-[#86748E] flex items-center gap-1">
                    <Clock className="size-3" />
                    <span>{ref.hours}</span>
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EAE0E8]">
                  <a
                    href={`tel:${ref.phone}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#31153D] px-3 py-1.5 text-sm font-bold text-white tabular-nums hover:bg-[#5A246E] transition-colors"
                  >
                    <Phone className="size-3.5" />
                    <span>{ref.displayPhone}</span>
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(ref.displayPhone)}
                    className="h-8 gap-1 text-xs text-[#5E4B66]"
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

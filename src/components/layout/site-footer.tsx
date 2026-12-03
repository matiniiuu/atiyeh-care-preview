"use client";

import React from "react";
import Link from "next/link";
import { Phone, Clock, ShieldCheck, ArrowUpLeft, Send } from "lucide-react";
import { BrandLogo } from "@/components/layout/site-header";
import { PHONE_REFERRALS } from "@/data/insurance";
import { CHANNEL_META } from "@/data/products";
import { useApp } from "@/context/app-context";

export function SiteFooter() {
  const { openPhoneReferral } = useApp();

  return (
    <footer className="bg-[#31153D] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-white/80 leading-7 max-w-sm">
              {CHANNEL_META.slogan} — پلتفرم یکپارچه کارت تخفیف درمانی و لیست پزشکان طرف قرارداد در کنار فروشگاه محصولات گیاهی مراقبتی و آرایشی لدورا.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={CHANNEL_META.telegramChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs text-white hover:bg-white/15 transition-colors"
              >
                <Send className="size-3.5 text-[#C29B61]" />
                <span>کانال تلگرام (pmlm_lnav)</span>
              </a>
              <a
                href={CHANNEL_META.telegramOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C29B61]/40 bg-[#C29B61]/15 px-3 py-1.5 text-xs text-[#F5E1BE] hover:bg-[#C29B61]/25 transition-colors"
              >
                <span>مشاوره و ثبت سفارش:</span>
                <span dir="ltr" className="font-bold">
                  {CHANNEL_META.telegramHandle}
                </span>
              </a>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/85">
              <ShieldCheck className="size-4 text-[#C29B61]" />
              <span>پوشش بیش از ۴۵۰ پزشک و مرکز درمانی طرف قرارداد</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">بخش بیمه و پزشکان</h3>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link href="/insurance" className="hover:text-white transition-colors">
                  طرح‌های کارت تخفیف
                </Link>
              </li>
              <li>
                <Link href="/insurance#doctors" className="hover:text-white transition-colors">
                  اسامی پزشکان و آدرس مطب‌ها
                </Link>
              </li>
              <li>
                <Link href="/insurance#centers" className="hover:text-white transition-colors">
                  مراکز درمانی طرف قرارداد
                </Link>
              </li>
              <li>
                <Link href="/workbench" className="hover:text-white transition-colors">
                  ورود به میز کار مشترکین
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openPhoneReferral("استعلام و صدور کارت")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  درخواست صدور تلفنی کارت
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">فروشگاه لدورا گلوئلا</h3>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  همه محصولات لدورا
                </Link>
              </li>
              <li>
                <Link href="/shop?category=مراقبت پوست" className="hover:text-white transition-colors">
                  مراقبت پوست و آبرسان‌ها
                </Link>
              </li>
              <li>
                <Link href="/shop?category=آرایشی بدون سرب" className="hover:text-white transition-colors">
                  آرایشی بدون سرب (رژلب و ریمل)
                </Link>
              </li>
              <li>
                <Link href="/shop?category=مراقبت مو و بدن" className="hover:text-white transition-colors">
                  شامپو، ماسک و مراقبت مو
                </Link>
              </li>
              <li>
                <a
                  href={CHANNEL_META.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  صفحه اینستاگرام گلوئلا
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-white">شماره‌های ثبت‌شده صدور و پشتیبانی</h3>
            <div className="space-y-2.5">
              {PHONE_REFERRALS.map((item) => (
                <a
                  key={item.id}
                  href={`tel:${item.phone}`}
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/6 px-3.5 py-2.5 hover:bg-white/12 transition-colors group"
                >
                  <div>
                    <p className="text-xs font-semibold text-white">{item.department}</p>
                    <p className="text-[11px] text-white/65 flex items-center gap-1 mt-0.5">
                      <Clock className="size-3" />
                      <span>{item.hours}</span>
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-sm font-bold text-[#C29B61] tabular-nums"
                    dir="ltr"
                  >
                    <Phone className="size-3.5" />
                    <span>{item.displayPhone}</span>
                    <ArrowUpLeft className="size-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>گلوئلا لدورا (LDORA Glowella) — سامانه کارت تخفیف سلامت، پزشکان و فروشگاه محصولات مروارید پنبه‌ریز</p>
          <p>ارسال به سراسر کشور | خرید نقدی و اقساطی با تضمین ثبات قیمت</p>
        </div>
      </div>
    </footer>
  );
}

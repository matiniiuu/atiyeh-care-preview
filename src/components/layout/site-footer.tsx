"use client";

import React from "react";
import Link from "next/link";
import { Phone, Clock, ShieldCheck, ArrowUpLeft } from "lucide-react";
import { BrandLogo } from "@/components/layout/site-header";
import { PHONE_REFERRALS } from "@/data/insurance";
import { useApp } from "@/context/app-context";

export function SiteFooter() {
  const { openPhoneReferral } = useApp();

  return (
    <footer className="bg-[#0F3D33] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-white/75 leading-7 max-w-sm">
              پلتفرم یکپارچه خدمات تخفیف درمانی، مشاوره بیمه‌ای و فروشگاه تخصصی محصولات مراقبتی، بهداشتی و آرایشی اصیل با مزایای اختصاصی برای مشترکین.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/85">
              <ShieldCheck className="size-4 text-[#C8A25A]" />
              <span>پوشش بیش از ۴۵۰ مرکز طرف قرارداد درمانی و زیبایی</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">بخش بیمه و کارت تخفیف</h3>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link href="/insurance" className="hover:text-white transition-colors">
                  معرفی طرح‌ها و تعرفه‌ها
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
            <h3 className="text-sm font-bold text-white">فروشگاه مراقبتی و آرایشی</h3>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  همه محصولات فروشگاه
                </Link>
              </li>
              <li>
                <Link href="/shop?category=پک‌های مراقبتی" className="hover:text-white transition-colors">
                  پک‌های مراقبت روزانه پوست
                </Link>
              </li>
              <li>
                <Link href="/shop?category=آرایشی" className="hover:text-white transition-colors">
                  محصولات آرایشی اصیل
                </Link>
              </li>
              <li>
                <Link href="/shop?category=مراقبت مو و ابزار زیبایی" className="hover:text-white transition-colors">
                  ابزار زیبایی و مراقبت مو
                </Link>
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
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 hover:bg-white/10 transition-colors group"
                >
                  <div>
                    <p className="text-xs font-semibold text-white">{item.department}</p>
                    <p className="text-[11px] text-white/65 flex items-center gap-1 mt-0.5">
                      <Clock className="size-3" />
                      <span>{item.hours}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-[#C8A25A] tabular-nums" dir="ltr">
                    <Phone className="size-3.5" />
                    <span>{item.displayPhone}</span>
                    <ArrowUpLeft className="size-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>پیش‌نمایش طراحی رابط کاربری آتیه‌کر — سامانه کارت تخفیف سلامت، بیمه و فروشگاه مراقبتی</p>
          <p>نسخه پیش‌نمایش تعاملی (Next.js + Tailwind CSS + shadcn/ui)</p>
        </div>
      </div>
    </footer>
  );
}

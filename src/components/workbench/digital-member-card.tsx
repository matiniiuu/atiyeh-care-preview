"use client";

import React from "react";
import { ShieldCheck, QrCode } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { type SubscriberProfile } from "@/data/insurance";

interface DigitalMemberCardProps {
  subscriber?: SubscriberProfile | null;
  compact?: boolean;
}

export function DigitalMemberCard({ subscriber, compact = false }: DigitalMemberCardProps) {
  const fullName = subscriber?.fullName ?? "علی رضایی";
  const planName = subscriber?.planName ?? "کارت طلایی خانوادگی";
  const cardNumber = subscriber?.cardNumber ?? "6219-8610-4429-1085";
  const expiryDate = subscriber?.expiryDate ?? "۱۴۰۶/۰۹/۱۵";
  const memberCode = subscriber?.memberCode ?? "ATY-406-8821";
  const isDiamond = subscriber?.planTier === "diamond";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 text-white shadow-xl ${
        isDiamond
          ? "border-[#C8A25A]/50 bg-gradient-to-br from-[#0A2620] via-[#12453A] to-[#0B2D26]"
          : "border-[#C8A25A]/40 bg-gradient-to-br from-[#0F3D33] via-[#144E41] to-[#0A2B24]"
      } ${compact ? "max-w-sm" : "w-full"}`}
    >
      {/* Subtle geometric metallic sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 size-48 rounded-full bg-[#C8A25A]/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-12 size-56 rounded-full bg-white/5 blur-2xl"
      />

      <div className="relative z-10 flex flex-col justify-between gap-6">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[#C8A25A]">
              <ShieldCheck className="size-4" />
              <span className="text-xs font-bold tracking-tight">آتیه‌کارت سلامت</span>
            </div>
            <p className="text-sm sm:text-base font-extrabold text-white">{planName}</p>
          </div>
          <Badge className="bg-[#C8A25A] text-[#0C1F1B] hover:bg-[#C8A25A] border-0 font-bold text-[11px]">
            اشتراک فعال
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="block text-[10px] text-white/65">شماره کارت عضویت</span>
            <p
              dir="ltr"
              className="text-base sm:text-lg font-bold tracking-wider text-white tabular-nums"
            >
              {cardNumber}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-2 text-[#C8A25A] shrink-0">
            <QrCode className="size-7" />
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 pt-3 border-t border-white/12 text-xs">
          <div>
            <span className="block text-[10px] text-white/60">نام مشترک</span>
            <span className="font-bold text-white">{fullName}</span>
          </div>
          <div>
            <span className="block text-[10px] text-white/60">کد اشتراک</span>
            <span dir="ltr" className="font-semibold text-white/90 tabular-nums">
              {memberCode}
            </span>
          </div>
          <div className="text-left">
            <span className="block text-[10px] text-white/60">اعتبار تا</span>
            <span className="font-bold text-[#C8A25A] tabular-nums">{expiryDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

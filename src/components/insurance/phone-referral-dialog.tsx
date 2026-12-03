"use client";

import React, { useState } from "react";
import {
  Phone,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PHONE_REFERRALS } from "@/data/insurance";
import { useApp } from "@/context/app-context";
import { toPersianDigits } from "@/lib/format";

export function PhoneReferralDialog() {
  const { phoneModalOpen, phoneModalContext, closePhoneReferral, showToast } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleCopy = async (id: string, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      showToast("شماره تماس در حافظه کپی شد.");
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast("امکان کپی خودکار وجود نداشت؛ لطفاً شماره را یادداشت کنید.");
    }
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || mobile.trim().length < 10) {
      showToast("لطفاً نام و شماره موبایل معتبر وارد کنید.");
      return;
    }
    const code = `REQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
    showToast("درخواست مشاوره تلفنی شما ثبت شد.");
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closePhoneReferral();
      setSubmittedRef(null);
      setFullName("");
      setMobile("");
    }
  };

  return (
    <Dialog open={phoneModalOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden gap-0 border-[#E3EAE7]">
        <div className="bg-[#0F3D33] px-6 py-5 text-white">
          <DialogHeader className="text-right">
            <div className="flex items-center gap-2 mb-1.5">
              <Badge className="bg-[#C8A25A] text-[#0C1F1B] hover:bg-[#C8A25A] border-0 font-semibold">
                ارجاع مستقیم صدور و مشاوره
              </Badge>
              {phoneModalContext && (
                <Badge variant="outline" className="border-white/25 text-white/90 bg-white/10">
                  {phoneModalContext}
                </Badge>
              )}
            </div>
            <DialogTitle className="text-lg font-bold text-white">
              شماره‌های ثبت‌شده برای تهیه کارت تخفیف و بیمه
            </DialogTitle>
            <DialogDescription className="text-white/80 text-xs sm:text-sm leading-6">
              صدور کارت سلامت آتیه‌کر و مشاوره بیمه‌نامه‌ها به صورت مستقیم از طریق شماره‌های رسمی زیر انجام می‌شود تا مناسب‌ترین طرح متناسب با نیاز شما فعال گردد.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto bg-white">
          <div className="space-y-3">
            {PHONE_REFERRALS.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-4 transition-colors ${
                  item.isPrimary
                    ? "border-[#15806B]/40 bg-[#F3FAF7]"
                    : "border-[#E3EAE7] bg-[#F8FAF9]"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-[#0C1F1B]">{item.department}</span>
                      {item.isPrimary && (
                        <Badge className="bg-[#15806B] text-white text-[11px]">خط اصلی صدور</Badge>
                      )}
                      {item.whatsappAvailable && (
                        <Badge variant="outline" className="border-[#15806B]/30 text-[#15806B] text-[11px]">
                          <MessageCircle className="size-3 ml-1" />
                          واتساپ فعال
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-[#4B635D]">{item.specialist}</p>
                    <p className="text-[11px] text-[#738A84] flex items-center gap-1.5">
                      <Clock className="size-3.5 shrink-0" />
                      <span>{item.hours}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${item.phone}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D33] px-3.5 py-2 text-sm font-bold text-white tabular-nums hover:bg-[#15806B] transition-colors"
                    >
                      <Phone className="size-3.5" />
                      <span>{item.displayPhone}</span>
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => handleCopy(item.id, item.displayPhone)}
                      aria-label={`کپی شماره ${item.displayPhone}`}
                      className="h-9 w-9 border-[#D6E0DC]"
                    >
                      {copiedId === item.id ? (
                        <Check className="size-4 text-[#15806B]" />
                      ) : (
                        <Copy className="size-4 text-[#4B635D]" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Separator />

          {submittedRef ? (
            <div className="rounded-xl border border-[#15806B]/30 bg-[#F3FAF7] p-4 space-y-2 text-center">
              <div className="mx-auto size-10 rounded-full bg-[#15806B]/15 text-[#15806B] flex items-center justify-center">
                <ShieldCheck className="size-5" />
              </div>
              <p className="font-bold text-sm text-[#0C1F1B]">
                درخواست شما با موفقیت ثبت شد
              </p>
              <p className="text-xs text-[#4B635D] leading-6">
                کارشناسان صدور حداکثر ظرف ۳۰ دقیقه با شماره{" "}
                <span dir="ltr" className="font-semibold text-[#0C1F1B] tabular-nums">
                  {mobile}
                </span>{" "}
                تماس می‌گیرند. کد پیگیری:{" "}
                <span dir="ltr" className="font-bold text-[#15806B] tabular-nums">
                  {submittedRef}
                </span>
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSubmittedRef(null)}
                className="mt-1"
              >
                ثبت درخواست جدید
              </Button>
            </div>
          ) : (
            <form onSubmit={handleCallbackSubmit} className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#0C1F1B] flex items-center gap-1.5">
                  <PhoneCall className="size-4 text-[#15806B]" />
                  <span>یا درخواست تماس فوری کارشناس ثبت کنید</span>
                </p>
                <span className="text-[11px] text-[#738A84]">
                  {toPersianDigits("پاسخگویی در کمتر از ۳۰ دقیقه")}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="ref-fullname" className="text-xs text-[#4B635D]">
                    نام و نام خانوادگی
                  </Label>
                  <Input
                    id="ref-fullname"
                    placeholder="مثلاً: رضا محمدی"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-9 bg-[#F8FAF9]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ref-mobile" className="text-xs text-[#4B635D]">
                    شماره تماس جهت هماهنگی
                  </Label>
                  <Input
                    id="ref-mobile"
                    dir="ltr"
                    placeholder="0912..."
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="h-9 bg-[#F8FAF9] text-left tabular-nums"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-[#738A84]">
                  بدون نیاز به پرداخت آنلاین؛ صدور پس از تایید تلفنی
                </p>
                <Button type="submit" className="bg-[#15806B] hover:bg-[#0F3D33] text-white h-9 px-5">
                  ثبت درخواست تماس
                </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

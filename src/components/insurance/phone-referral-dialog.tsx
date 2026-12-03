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
  Send,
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
import { CHANNEL_META } from "@/data/products";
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
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden gap-0 border-[#EAE0E8]">
        <div className="bg-[#31153D] px-6 py-5 text-white">
          <DialogHeader className="text-right">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <Badge className="bg-[#C29B61] text-[#1D0D24] hover:bg-[#C29B61] border-0 font-bold">
                ارجاع مستقیم صدور و هماهنگی نوبت
              </Badge>
              {phoneModalContext && (
                <Badge variant="outline" className="border-white/25 text-white/90 bg-white/10">
                  {phoneModalContext}
                </Badge>
              )}
            </div>
            <DialogTitle className="text-lg font-bold text-white">
              شماره‌های ثبت‌شده برای تهیه کارت تخفیف، بیمه و نوبت پزشکان
            </DialogTitle>
            <DialogDescription className="text-white/80 text-xs sm:text-sm leading-6">
              صدور کارت سلامت گلوئلا، هماهنگی مطب پزشکان طرف قرارداد و مشاوره بیمه‌نامه‌ها مستقیماً از طریق شماره‌های رسمی زیر انجام می‌شود.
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
                    ? "border-[#5A246E]/35 bg-[#F7F1F8]"
                    : "border-[#EAE0E8] bg-[#FAF7F9]"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-[#1D0D24]">{item.department}</span>
                      {item.isPrimary && (
                        <Badge className="bg-[#5A246E] text-white text-[11px]">خط اصلی صدور</Badge>
                      )}
                      {item.whatsappAvailable && (
                        <Badge variant="outline" className="border-[#5A246E]/30 text-[#5A246E] text-[11px]">
                          <MessageCircle className="size-3 ml-1" />
                          واتساپ فعال
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-[#5E4B66]">{item.specialist}</p>
                    <p className="text-[11px] text-[#86748E] flex items-center gap-1.5">
                      <Clock className="size-3.5 shrink-0" />
                      <span>{item.hours}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${item.phone}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#31153D] px-3.5 py-2 text-sm font-bold text-white tabular-nums hover:bg-[#5A246E] transition-colors"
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
                      className="h-9 w-9 border-[#DDD0DB]"
                    >
                      {copiedId === item.id ? (
                        <Check className="size-4 text-[#5A246E]" />
                      ) : (
                        <Copy className="size-4 text-[#5E4B66]" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EAE0E8] bg-[#FAF7F9] px-4 py-3 text-xs">
            <span className="text-[#5E4B66]">مشاوره آنلاین از طریق تلگرام رسمی کانال:</span>
            <a
              href={CHANNEL_META.telegramOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#5A246E] hover:underline"
            >
              <Send className="size-3.5" />
              <span dir="ltr">{CHANNEL_META.telegramHandle}</span>
            </a>
          </div>

          <Separator />

          {submittedRef ? (
            <div className="rounded-xl border border-[#5A246E]/30 bg-[#F7F1F8] p-4 space-y-2 text-center">
              <div className="mx-auto size-10 rounded-full bg-[#5A246E]/15 text-[#5A246E] flex items-center justify-center">
                <ShieldCheck className="size-5" />
              </div>
              <p className="font-bold text-sm text-[#1D0D24]">
                درخواست شما با موفقیت ثبت شد
              </p>
              <p className="text-xs text-[#5E4B66] leading-6">
                کارشناسان صدور حداکثر ظرف ۳۰ دقیقه با شماره{" "}
                <span dir="ltr" className="font-semibold text-[#1D0D24] tabular-nums">
                  {mobile}
                </span>{" "}
                تماس می‌گیرند. کد پیگیری:{" "}
                <span dir="ltr" className="font-bold text-[#5A246E] tabular-nums">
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
                <p className="text-sm font-bold text-[#1D0D24] flex items-center gap-1.5">
                  <PhoneCall className="size-4 text-[#5A246E]" />
                  <span>یا درخواست تماس فوری کارشناس ثبت کنید</span>
                </p>
                <span className="text-[11px] text-[#86748E]">
                  {toPersianDigits("پاسخگویی در کمتر از ۳۰ دقیقه")}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="ref-fullname" className="text-xs text-[#5E4B66]">
                    نام و نام خانوادگی
                  </Label>
                  <Input
                    id="ref-fullname"
                    placeholder="مثلاً: رضا محمدی"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-9 bg-[#FAF7F9]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ref-mobile" className="text-xs text-[#5E4B66]">
                    شماره تماس جهت هماهنگی
                  </Label>
                  <Input
                    id="ref-mobile"
                    dir="ltr"
                    placeholder="0912..."
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="h-9 bg-[#FAF7F9] text-left tabular-nums"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-[#86748E]">
                  بدون نیاز به پرداخت آنلاین؛ صدور پس از تایید تلفنی
                </p>
                <Button type="submit" className="bg-[#5A246E] hover:bg-[#31153D] text-white h-9 px-5">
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

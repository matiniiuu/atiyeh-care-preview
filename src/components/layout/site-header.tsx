"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PhoneCall,
  ShoppingBag,
  UserCheck,
  LogIn,
  Menu,
  ShieldPlus,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useApp } from "@/context/app-context";
import { CHANNEL_META } from "@/data/products";
import { assetUrl, toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/insurance", label: "پزشکان، بیمه و کارت تخفیف" },
  { href: "/shop", label: "فروشگاه لدورا گلوئلا" },
  { href: "/workbench", label: "میز کار مشترکین" },
];

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <div
        className={cn(
          "size-9 rounded-xl overflow-hidden border-2 shrink-0 bg-[#31153D]",
          inverted ? "border-[#C29B61]/70" : "border-[#C29B61]"
        )}
      >
        <img
          src={assetUrl(CHANNEL_META.avatar)}
          alt={CHANNEL_META.brandEn}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col">
        <span
          className={cn(
            "text-base font-extrabold tracking-tight leading-none",
            inverted ? "text-white" : "text-[#1D0D24]"
          )}
        >
          {CHANNEL_META.brandName}
        </span>
        <span
          className={cn(
            "text-[10px] font-medium mt-1 leading-none",
            inverted ? "text-white/70" : "text-[#5E4B66]"
          )}
        >
          سلامت درمانی و مراقبت پوستی لدورا
        </span>
      </div>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const { subscriber, cartCount, setCartOpen, openPhoneReferral } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EAE0E8] bg-[#FAF7F9]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 lg:gap-8">
          <BrandLogo />
          <nav className="hidden md:flex items-center gap-1" aria-label="منوی اصلی">
            {NAV_LINKS.map((link) => {
              const active = normalizedPath === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "bg-[#F3ECF4] text-[#31153D] font-bold"
                      : "text-[#5E4B66] hover:text-[#1D0D24] hover:bg-[#EFE4F1]/60"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => openPhoneReferral("درخواست مشاوره و صدور کارت")}
            className="hidden lg:inline-flex h-9 gap-1.5 border-[#DDD0DB] bg-white text-[#31153D] hover:bg-[#F3ECF4]"
          >
            <PhoneCall className="size-3.5 text-[#5A246E]" />
            <span>دریافت کارت / تماس</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setCartOpen(true)}
            className="relative h-9 px-3 border-[#DDD0DB] bg-white text-[#1D0D24] hover:bg-[#F3ECF4]"
            aria-label="باز کردن سبد خرید"
          >
            <ShoppingBag className="size-4 text-[#31153D]" />
            <span className="hidden sm:inline text-xs font-semibold">سبد خرید</span>
            {cartCount > 0 && (
              <Badge className="h-5 min-w-5 px-1.5 rounded-full bg-[#5A246E] text-white text-[11px] tabular-nums">
                {toPersianDigits(cartCount)}
              </Badge>
            )}
          </Button>

          <Button
            size="sm"
            render={<Link href="/workbench" />}
            className={cn(
              "h-9 gap-1.5 px-3.5 font-semibold",
              subscriber
                ? "bg-[#5A246E] hover:bg-[#31153D] text-white"
                : "bg-[#31153D] hover:bg-[#5A246E] text-white"
            )}
          >
            {subscriber ? (
              <>
                <UserCheck className="size-3.5 text-[#C29B61]" />
                <span className="hidden sm:inline">{subscriber.fullName}</span>
                <span className="sm:hidden">میز کار</span>
              </>
            ) : (
              <>
                <LogIn className="size-3.5" />
                <span>میز کار مشترکین</span>
              </>
            )}
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-9 w-9"
                  aria-label="منوی موبایل"
                />
              }
            >
              <Menu className="size-5 text-[#1D0D24]" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0 bg-white">
              <SheetHeader className="p-5 border-b border-[#EAE0E8] text-right">
                <SheetTitle className="text-right">
                  <BrandLogo />
                </SheetTitle>
              </SheetHeader>
              <div className="p-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const active = normalizedPath === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium",
                        active
                          ? "bg-[#F3ECF4] text-[#31153D] font-bold"
                          : "text-[#5E4B66] hover:bg-[#FAF7F9]"
                      )}
                    >
                      <span>{link.label}</span>
                      {link.href === "/insurance" && <ShieldPlus className="size-4 text-[#5A246E]" />}
                      {link.href === "/shop" && <Sparkles className="size-4 text-[#97434E]" />}
                    </Link>
                  );
                })}
                <div className="pt-3 mt-3 border-t border-[#EAE0E8]">
                  <Button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openPhoneReferral("مشاوره و صدور کارت");
                    }}
                    className="w-full bg-[#31153D] hover:bg-[#5A246E] text-white gap-2"
                  >
                    <PhoneCall className="size-4" />
                    <span>شماره‌های صدور و مشاوره</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

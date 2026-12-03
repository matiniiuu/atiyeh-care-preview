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
import { toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/insurance", label: "بیمه و کارت تخفیف" },
  { href: "/shop", label: "فروشگاه مراقبتی و آرایشی" },
  { href: "/workbench", label: "میز کار مشترکین" },
];

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <div
        className={cn(
          "size-9 rounded-xl flex items-center justify-center border transition-colors",
          inverted
            ? "bg-white/10 border-white/20 text-[#C8A25A]"
            : "bg-[#0F3D33] border-[#0F3D33] text-[#C8A25A]"
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M12 3L4.5 6.2v5.4c0 4.7 3.2 8.9 7.5 10.1 4.3-1.2 7.5-5.4 7.5-10.1V6.2L12 3z" />
          <path d="M9.5 12.2c1.2-2.2 3.3-3.4 5.3-3.5-.3 2.4-1.6 4.4-4 5.4-.9.4-1.8.2-2.2-.5.2-.5.5-1 .9-1.4z" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={cn(
            "text-base font-extrabold tracking-tight leading-none",
            inverted ? "text-white" : "text-[#0C1F1B]"
          )}
        >
          آتیه‌کر
        </span>
        <span
          className={cn(
            "text-[10px] font-medium mt-1 leading-none",
            inverted ? "text-white/70" : "text-[#4B635D]"
          )}
        >
          سلامت درمانی و مراقبت پوستی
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
    <header className="sticky top-0 z-40 w-full border-b border-[#E3EAE7] bg-[#F8FAF9]/90 backdrop-blur-md">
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
                      ? "bg-[#E6F2EE] text-[#0F3D33] font-semibold"
                      : "text-[#4B635D] hover:text-[#0C1F1B] hover:bg-[#EDF3F0]/70"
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
            className="hidden lg:inline-flex h-9 gap-1.5 border-[#D6E0DC] bg-white text-[#0F3D33] hover:bg-[#E6F2EE]"
          >
            <PhoneCall className="size-3.5 text-[#15806B]" />
            <span>دریافت کارت / تماس</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setCartOpen(true)}
            className="relative h-9 px-3 border-[#D6E0DC] bg-white text-[#0C1F1B] hover:bg-[#EDF3F0]"
            aria-label="باز کردن سبد خرید"
          >
            <ShoppingBag className="size-4 text-[#0F3D33]" />
            <span className="hidden sm:inline text-xs font-semibold">سبد خرید</span>
            {cartCount > 0 && (
              <Badge className="h-5 min-w-5 px-1.5 rounded-full bg-[#15806B] text-white text-[11px] tabular-nums">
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
                ? "bg-[#15806B] hover:bg-[#0F3D33] text-white"
                : "bg-[#0F3D33] hover:bg-[#15806B] text-white"
            )}
          >
            {subscriber ? (
              <>
                <UserCheck className="size-3.5 text-[#C8A25A]" />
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
              <Menu className="size-5 text-[#0C1F1B]" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0 bg-white">
              <SheetHeader className="p-5 border-b border-[#E3EAE7] text-right">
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
                          ? "bg-[#E6F2EE] text-[#0F3D33] font-bold"
                          : "text-[#4B635D] hover:bg-[#F1F5F3]"
                      )}
                    >
                      <span>{link.label}</span>
                      {link.href === "/insurance" && <ShieldPlus className="size-4 text-[#15806B]" />}
                      {link.href === "/shop" && <Sparkles className="size-4 text-[#B55D6E]" />}
                    </Link>
                  );
                })}
                <div className="pt-3 mt-3 border-t border-[#E3EAE7]">
                  <Button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openPhoneReferral("مشاوره و صدور کارت");
                    }}
                    className="w-full bg-[#0F3D33] text-white gap-2"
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

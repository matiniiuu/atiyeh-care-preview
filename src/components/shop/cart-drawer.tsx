"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  Truck,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useApp } from "@/context/app-context";
import { CHANNEL_META } from "@/data/products";
import { assetUrl, formatToman, toPersianDigits } from "@/lib/format";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    getCartItemsDetailed,
    updateCartQty,
    removeFromCart,
    clearCart,
    subscriber,
    showToast,
  } = useApp();

  const [paymentMode, setPaymentMode] = useState<"cash" | "installment">("cash");
  const [orderCompletedCode, setOrderCompletedCode] = useState<string | null>(null);
  const items = getCartItemsDetailed();

  const subtotal = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const subscriberDiscount = subscriber
    ? items.reduce(
        (sum, { product, quantity }) =>
          sum + Math.round((product.price * product.memberDiscountPercent) / 100) * quantity,
        0
      )
    : 0;
  const finalTotal = Math.max(0, subtotal - subscriberDiscount);
  const freeShippingReached = finalTotal >= CHANNEL_META.freeShippingThreshold;

  const handleCheckout = () => {
    const code = `GLW-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompletedCode(code);
    clearCart();
    showToast(
      paymentMode === "installment"
        ? "رزرو اقساطی با تضمین ثبات قیمت ثبت شد."
        : "سفارش نقدی شما با موفقیت ثبت شد."
    );
  };

  const handleOpenChange = (open: boolean) => {
    setCartOpen(open);
    if (!open) setOrderCompletedCode(null);
  };

  return (
    <Sheet open={cartOpen} onOpenChange={handleOpenChange}>
      <SheetContent side="left" className="w-full sm:max-w-md flex flex-col p-0 bg-white">
        <SheetHeader className="p-5 border-b border-[#EAE0E8] text-right">
          <div className="flex items-center justify-between pl-8">
            <SheetTitle className="flex items-center gap-2 text-base font-bold text-[#1D0D24]">
              <ShoppingBag className="size-4 text-[#5A246E]" />
              <span>سبد خرید لدورا گلوئلا</span>
            </SheetTitle>
            {items.length > 0 && (
              <Badge variant="secondary" className="bg-[#F3ECF4] text-[#31153D]">
                {toPersianDigits(items.reduce((a, b) => a + b.quantity, 0))} کالا
              </Badge>
            )}
          </div>
          <SheetDescription className="text-xs text-[#5E4B66]">
            امکان خرید نقدی یا رزرو اقساطی با تضمین عدم تغییر قیمت
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          {orderCompletedCode ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <div className="size-14 rounded-full bg-[#F3ECF4] text-[#5A246E] flex items-center justify-center">
                <CheckCircle2 className="size-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-base text-[#1D0D24]">
                  {paymentMode === "installment"
                    ? "سفارش و رزرو اقساطی شما ثبت شد"
                    : "سفارش نقدی شما با موفقیت ثبت شد"}
                </h3>
                <p className="text-xs text-[#5E4B66] leading-6 max-w-xs mx-auto">
                  {paymentMode === "installment"
                    ? "نرخ این سبد خرید برای شما ثابت شد و برای هماهنگی اقساط می‌توانید با @ldora_glowella در ارتباط باشید."
                    : "این پیش‌نمایش خرید آزمایشی است. کد پیگیری سفارش شما:"}
                </p>
                <p dir="ltr" className="font-bold text-base text-[#5A246E] tabular-nums">
                  {orderCompletedCode}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setOrderCompletedCode(null);
                  setCartOpen(false);
                }}
              >
                بازگشت به فروشگاه
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="size-14 rounded-2xl bg-[#F5EFF6] text-[#5E4B66] flex items-center justify-center">
                <ShoppingBag className="size-6" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-sm text-[#1D0D24]">سبد خرید شما خالی است</p>
                <p className="text-xs text-[#86748E]">
                  محصولات مراقبت پوست، مو و آرایشی لدورا را از فروشگاه انتخاب کنید.
                </p>
              </div>
              <Button
                variant="outline"
                render={<Link href="/shop" />}
                onClick={() => setCartOpen(false)}
                className="gap-1.5"
              >
                <span>مشاهده محصولات</span>
                <ArrowLeft className="size-3.5" />
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div
                className={`rounded-xl border px-3 py-2 text-xs flex items-center gap-2 ${
                  freeShippingReached
                    ? "border-[#5A246E]/30 bg-[#F7F1F8] text-[#31153D]"
                    : "border-[#EAE0E8] bg-[#FAF7F9] text-[#5E4B66]"
                }`}
              >
                <Truck className="size-4 text-[#5A246E] shrink-0" />
                <span>
                  {freeShippingReached
                    ? "ارسال رایگان به سراسر کشور برای سبد شما فعال شد!"
                    : `تا ارسال رایگان: ${formatToman(
                        CHANNEL_META.freeShippingThreshold - finalTotal
                      )} دیگر`}
                </span>
              </div>

              {items.map(({ product, quantity, variantLabel, variantImage }) => (
                <div
                  key={`${product.id}-${variantLabel ?? "default"}`}
                  className="flex gap-3.5 rounded-xl border border-[#EAE0E8] bg-[#FAF7F9] p-3"
                >
                  <img
                    src={assetUrl(variantImage ?? product.image)}
                    alt={product.name}
                    className="size-20 rounded-lg object-cover border border-[#EAE0E8] bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#1D0D24] line-clamp-2 leading-5">
                          {product.name}
                        </p>
                        {variantLabel && (
                          <p className="text-[11px] font-semibold text-[#5A246E] mt-0.5">
                            رنگ/مدل: {variantLabel}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id, variantLabel)}
                        className="text-[#86748E] hover:text-[#C53944] p-1 rounded-md transition-colors"
                        aria-label={`حذف ${product.name}`}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center rounded-lg border border-[#DDD0DB] bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, quantity + 1, variantLabel)}
                          className="p-1.5 text-[#31153D] hover:bg-[#F3ECF4] rounded-r-lg"
                          aria-label="افزایش تعداد"
                        >
                          <Plus className="size-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold tabular-nums text-[#1D0D24]">
                          {toPersianDigits(quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, quantity - 1, variantLabel)}
                          className="p-1.5 text-[#31153D] hover:bg-[#F3ECF4] rounded-l-lg"
                          aria-label="کاهش تعداد"
                        >
                          <Minus className="size-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#31153D] tabular-nums">
                        {formatToman(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderCompletedCode && (
          <SheetFooter className="p-5 border-t border-[#EAE0E8] bg-[#FAF7F9] space-y-3">
            {/* Payment Mode Toggle (Cash vs Installment Price-Lock from post #1148) */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMode("cash")}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  paymentMode === "cash"
                    ? "border-[#31153D] bg-[#31153D] text-white"
                    : "border-[#DDD0DB] bg-white text-[#5E4B66]"
                }`}
              >
                خرید نقدی (ارسال فوری)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode("installment")}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  paymentMode === "installment"
                    ? "border-[#5A246E] bg-[#5A246E] text-white"
                    : "border-[#DDD0DB] bg-white text-[#5E4B66]"
                }`}
              >
                رزرو اقساطی (ثبات قیمت)
              </button>
            </div>

            {subscriber ? (
              <div className="flex items-center justify-between rounded-lg bg-[#F3ECF4] px-3 py-2 text-xs text-[#31153D]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles className="size-3.5 text-[#C29B61]" />
                  تخفیف مشترک ({subscriber.planName})
                </span>
                <span className="font-bold tabular-nums">
                  {formatToman(subscriberDiscount)} −
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-dashed border-[#5A246E]/35 bg-white px-3 py-2 text-[11px] text-[#5E4B66]">
                <span>دارای کارت سلامت گلوئلا هستید؟</span>
                <Link
                  href="/workbench"
                  onClick={() => setCartOpen(false)}
                  className="font-bold text-[#5A246E] hover:underline"
                >
                  ورود مشترکین (تا ۱۵٪ تخفیف)
                </Link>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#5E4B66]">
                <span>جمع کل اقلام</span>
                <span className="tabular-nums">{formatToman(subtotal)}</span>
              </div>
              <Separator className="my-1.5" />
              <div className="flex items-center justify-between text-sm font-bold text-[#1D0D24]">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-[#31153D] tabular-nums">{formatToman(finalTotal)}</span>
              </div>
            </div>

            <Button
              onClick={handleCheckout}
              className="w-full h-10 bg-[#31153D] hover:bg-[#5A246E] text-white font-semibold"
            >
              {paymentMode === "installment"
                ? "ثبت رزرو اقساطی با تضمین ثبات قیمت"
                : "ثبت نهایی سفارش نقدی (پیش‌نمایش)"}
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

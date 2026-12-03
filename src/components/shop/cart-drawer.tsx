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

  const handleCheckout = () => {
    const code = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompletedCode(code);
    clearCart();
    showToast("سفارش آزمایشی شما با موفقیت ثبت شد.");
  };

  const handleOpenChange = (open: boolean) => {
    setCartOpen(open);
    if (!open) setOrderCompletedCode(null);
  };

  return (
    <Sheet open={cartOpen} onOpenChange={handleOpenChange}>
      <SheetContent side="left" className="w-full sm:max-w-md flex flex-col p-0 bg-white">
        <SheetHeader className="p-5 border-b border-[#E3EAE7] text-right">
          <div className="flex items-center justify-between pl-8">
            <SheetTitle className="flex items-center gap-2 text-base font-bold text-[#0C1F1B]">
              <ShoppingBag className="size-4 text-[#15806B]" />
              <span>سبد خرید فروشگاه مراقبتی</span>
            </SheetTitle>
            {items.length > 0 && (
              <Badge variant="secondary" className="bg-[#EDF3F0] text-[#0F3D33]">
                {toPersianDigits(items.reduce((a, b) => a + b.quantity, 0))} کالا
              </Badge>
            )}
          </div>
          <SheetDescription className="text-xs text-[#4B635D]">
            ارسال سریع محصولات مراقبت پوست، بهداشتی و آرایشی با ضمانت اصالت
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          {orderCompletedCode ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <div className="size-14 rounded-full bg-[#15806B]/12 text-[#15806B] flex items-center justify-center">
                <CheckCircle2 className="size-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-base text-[#0C1F1B]">
                  سفارش شما با موفقیت ثبت شد
                </h3>
                <p className="text-xs text-[#4B635D] leading-6 max-w-xs mx-auto">
                  این پیش‌نمایش خرید آزمایشی است. کد پیگیری سفارش شما:
                </p>
                <p dir="ltr" className="font-bold text-base text-[#15806B] tabular-nums">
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
              <div className="size-14 rounded-2xl bg-[#F1F5F3] text-[#4B635D] flex items-center justify-center">
                <ShoppingBag className="size-6" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-sm text-[#0C1F1B]">سبد خرید شما خالی است</p>
                <p className="text-xs text-[#738A84]">
                  محصولات مراقبت پوست، بهداشتی و آرایشی را از فروشگاه انتخاب کنید.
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
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-xl border border-[#E3EAE7] bg-[#F8FAF9] p-3"
                >
                  <img
                    src={assetUrl(product.image)}
                    alt={product.name}
                    className="size-20 rounded-lg object-cover border border-[#E3EAE7] bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#0C1F1B] line-clamp-2 leading-5">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-[#738A84] mt-0.5">{product.brand}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-[#738A84] hover:text-[#C53944] p-1 rounded-md transition-colors"
                        aria-label={`حذف ${product.name}`}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center rounded-lg border border-[#D6E0DC] bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, quantity + 1)}
                          className="p-1.5 text-[#0F3D33] hover:bg-[#F1F5F3] rounded-r-lg"
                          aria-label="افزایش تعداد"
                        >
                          <Plus className="size-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold tabular-nums text-[#0C1F1B]">
                          {toPersianDigits(quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, quantity - 1)}
                          className="p-1.5 text-[#0F3D33] hover:bg-[#F1F5F3] rounded-l-lg"
                          aria-label="کاهش تعداد"
                        >
                          <Minus className="size-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#0F3D33] tabular-nums">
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
          <SheetFooter className="p-5 border-t border-[#E3EAE7] bg-[#F8FAF9] space-y-3">
            {subscriber ? (
              <div className="flex items-center justify-between rounded-lg bg-[#E6F2EE] px-3 py-2 text-xs text-[#0F3D33]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles className="size-3.5 text-[#C8A25A]" />
                  تخفیف مشترک ({subscriber.planName})
                </span>
                <span className="font-bold tabular-nums">
                  {formatToman(subscriberDiscount)} −
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-dashed border-[#15806B]/35 bg-white px-3 py-2 text-[11px] text-[#4B635D]">
                <span>دارای کارت تخفیف آتیه هستید؟</span>
                <Link
                  href="/workbench"
                  onClick={() => setCartOpen(false)}
                  className="font-bold text-[#15806B] hover:underline"
                >
                  ورود مشترکین (تا ۱۵٪ تخفیف)
                </Link>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#4B635D]">
                <span>جمع کل اقلام</span>
                <span className="tabular-nums">{formatToman(subtotal)}</span>
              </div>
              <Separator className="my-1.5" />
              <div className="flex items-center justify-between text-sm font-bold text-[#0C1F1B]">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-[#0F3D33] tabular-nums">{formatToman(finalTotal)}</span>
              </div>
            </div>

            <Button
              onClick={handleCheckout}
              className="w-full h-10 bg-[#0F3D33] hover:bg-[#15806B] text-white font-semibold"
            >
              ثبت نهایی سفارش (پیش‌نمایش)
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

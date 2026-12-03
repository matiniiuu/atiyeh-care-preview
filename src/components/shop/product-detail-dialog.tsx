"use client";

import React, { useState } from "react";
import {
  Star,
  Check,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { type Product } from "@/data/products";
import { useApp } from "@/context/app-context";
import { assetUrl, formatPercent, formatToman, toPersianDigits } from "@/lib/format";

interface ProductDetailDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailDialog({
  product,
  open,
  onOpenChange,
}: ProductDetailDialogProps) {
  const { addToCart, setCartOpen, subscriber } = useApp();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const memberPrice = Math.round(product.price * (1 - product.memberDiscountPercent / 100));

  const handleAdd = () => {
    addToCart(product.id, qty);
    setQty(1);
    onOpenChange(false);
    setCartOpen(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden gap-0 border-[#E3EAE7]">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#F1F5F3] relative min-h-[260px]">
            <img
              src={assetUrl(product.image)}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <Badge className="absolute top-4 right-4 bg-[#0F3D33] text-white">
                {product.badge}
              </Badge>
            )}
          </div>

          <div className="md:col-span-7 p-6 flex flex-col justify-between bg-white space-y-5">
            <div className="space-y-3">
              <DialogHeader className="text-right space-y-1.5 pl-6">
                <div className="flex items-center gap-2 text-xs text-[#4B635D]">
                  <span className="font-semibold text-[#15806B]">{product.category}</span>
                  <span>•</span>
                  <span>{product.brand}</span>
                </div>
                <DialogTitle className="text-lg font-extrabold text-[#0C1F1B] leading-7">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="text-xs text-[#4B635D] leading-6">
                  {product.shortDesc}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <Badge variant="outline" className="border-[#D6E0DC] bg-[#F8FAF9] gap-1">
                  <Star className="size-3 fill-[#C8A25A] text-[#C8A25A]" />
                  <span className="tabular-nums">
                    {toPersianDigits(product.rating)} ({toPersianDigits(product.reviewCount)} نظر)
                  </span>
                </Badge>
                <Badge variant="outline" className="border-[#D6E0DC] bg-[#F8FAF9]">
                  {product.skinType}
                </Badge>
                <Badge variant="outline" className="border-[#D6E0DC] bg-[#F8FAF9]">
                  {product.volume}
                </Badge>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0C1F1B]">ویژگی‌های کلیدی محصول:</p>
                <ul className="space-y-1.5">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#4B635D]">
                      <Check className="size-3.5 text-[#15806B] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E3EAE7]">
              <div className="flex items-center justify-between rounded-xl bg-[#F3FAF7] border border-[#15806B]/25 px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-[#0F3D33]">
                  <Sparkles className="size-4 text-[#C8A25A]" />
                  <span>
                    تخفیف اختصاصی مشترکین آتیه‌کارت ({formatPercent(product.memberDiscountPercent)})
                  </span>
                </span>
                <span className="font-extrabold text-[#15806B] tabular-nums">
                  {formatToman(memberPrice)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  {product.originalPrice && (
                    <span className="block text-xs text-[#738A84] line-through tabular-nums">
                      {formatToman(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-lg font-extrabold text-[#0C1F1B] tabular-nums">
                    {subscriber ? formatToman(memberPrice) : formatToman(product.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="inline-flex items-center rounded-xl border border-[#D6E0DC] bg-[#F8FAF9] h-10">
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="px-2.5 h-full text-[#0F3D33] hover:bg-[#EDF3F0] rounded-r-xl"
                      aria-label="افزایش تعداد"
                    >
                      <Plus className="size-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold tabular-nums">
                      {toPersianDigits(qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="px-2.5 h-full text-[#0F3D33] hover:bg-[#EDF3F0] rounded-l-xl"
                      aria-label="کاهش تعداد"
                    >
                      <Minus className="size-3.5" />
                    </button>
                  </div>

                  <Button
                    type="button"
                    onClick={handleAdd}
                    className="h-10 px-5 bg-[#0F3D33] hover:bg-[#15806B] text-white gap-2 rounded-xl font-semibold"
                  >
                    <ShoppingBag className="size-4" />
                    <span>افزودن به سبد</span>
                  </Button>
                </div>
              </div>

              <p className="text-[11px] text-[#738A84] flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-[#15806B]" />
                <span>تضمین اصالت کالا و ارسال سریع در بسته‌بندی ایمن</span>
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

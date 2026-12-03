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
  Send,
  FlaskConical,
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
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  if (!product) return null;

  const activeIdx =
    product.colorVariants && selectedVariantIdx < product.colorVariants.length
      ? selectedVariantIdx
      : 0;
  const selectedVariant = product.colorVariants?.[activeIdx];
  const displayImage = selectedVariant?.image ?? product.image;
  const memberPrice = Math.round(product.price * (1 - product.memberDiscountPercent / 100));

  const handleAdd = () => {
    addToCart(product.id, qty, selectedVariant?.name, selectedVariant?.image);
    setQty(1);
    setSelectedVariantIdx(0);
    onOpenChange(false);
    setCartOpen(true);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setSelectedVariantIdx(0);
          setQty(1);
        }
        onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden gap-0 border-[#EAE0E8]">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#F5EFF6] relative min-h-[260px]">
            <img
              src={assetUrl(displayImage)}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <Badge className="absolute top-4 right-4 bg-[#31153D] text-white">
                {product.badge}
              </Badge>
            )}
          </div>

          <div className="md:col-span-7 p-6 flex flex-col justify-between bg-white space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="space-y-3">
              <DialogHeader className="text-right space-y-1.5 pl-6">
                <div className="flex items-center gap-2 text-xs text-[#5E4B66] flex-wrap">
                  <span className="font-semibold text-[#5A246E]">{product.category}</span>
                  <span>•</span>
                  <span>{product.brand}</span>
                </div>
                <DialogTitle className="text-lg font-extrabold text-[#1D0D24] leading-7">
                  {product.name}
                </DialogTitle>
                <p dir="ltr" className="text-[11px] font-medium text-[#86748E] text-right">
                  {product.englishName}
                </p>
                <DialogDescription className="text-xs text-[#5E4B66] leading-6">
                  {product.shortDesc}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <Badge variant="outline" className="border-[#DDD0DB] bg-[#FAF7F9] gap-1">
                  <Star className="size-3 fill-[#C29B61] text-[#C29B61]" />
                  <span className="tabular-nums">
                    {toPersianDigits(product.rating)} ({toPersianDigits(product.reviewCount)} نظر)
                  </span>
                </Badge>
                <Badge variant="outline" className="border-[#DDD0DB] bg-[#FAF7F9]">
                  {product.skinHairTag}
                </Badge>
                <Badge variant="outline" className="border-[#DDD0DB] bg-[#FAF7F9]">
                  {product.volume}
                </Badge>
              </div>

              {product.colorVariants && product.colorVariants.length > 0 && (
                <div className="rounded-xl border border-[#EAE0E8] bg-[#FAF7F9] p-3 space-y-2">
                  <p className="text-xs font-bold text-[#1D0D24]">
                    انتخاب رنگ / مدل:{" "}
                    <span className="text-[#5A246E]">{selectedVariant?.name}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colorVariants.map((variant, idx) => (
                      <button
                        key={variant.code}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                          idx === activeIdx
                            ? "border-[#31153D] bg-[#F3ECF4] text-[#31153D] font-bold"
                            : "border-[#DDD0DB] bg-white text-[#5E4B66] hover:bg-[#FAF7F9]"
                        }`}
                      >
                        <span
                          className="size-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: variant.hex }}
                        />
                        <span>{variant.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-xl bg-[#F7F1F8] border border-[#EAE0E8] p-3 text-xs space-y-1">
                <p className="font-bold text-[#31153D] flex items-center gap-1.5">
                  <FlaskConical className="size-3.5 text-[#5A246E]" />
                  <span>ترکیبات موثر:</span>
                </p>
                <p className="text-[#5E4B66] leading-6">{product.ingredients}</p>
              </div>

              <Separator />

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#1D0D24]">ویژگی‌های کلیدی:</p>
                <ul className="space-y-1.5">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#5E4B66]">
                      <Check className="size-3.5 text-[#5A246E] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#EAE0E8]">
              <div className="flex items-center justify-between rounded-xl bg-[#F7F1F8] border border-[#5A246E]/25 px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-[#31153D]">
                  <Sparkles className="size-4 text-[#C29B61]" />
                  <span>
                    قیمت مشترکین کارت سلامت ({formatPercent(product.memberDiscountPercent)} تخفیف)
                  </span>
                </span>
                <span className="font-extrabold text-[#5A246E] tabular-nums">
                  {formatToman(memberPrice)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  {product.originalPrice && (
                    <span className="block text-xs text-[#86748E] line-through tabular-nums">
                      {formatToman(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-lg font-extrabold text-[#1D0D24] tabular-nums">
                    {subscriber ? formatToman(memberPrice) : formatToman(product.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="inline-flex items-center rounded-xl border border-[#DDD0DB] bg-[#FAF7F9] h-10">
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="px-2.5 h-full text-[#31153D] hover:bg-[#F3ECF4] rounded-r-xl"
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
                      className="px-2.5 h-full text-[#31153D] hover:bg-[#F3ECF4] rounded-l-xl"
                      aria-label="کاهش تعداد"
                    >
                      <Minus className="size-3.5" />
                    </button>
                  </div>

                  <Button
                    type="button"
                    onClick={handleAdd}
                    className="h-10 px-5 bg-[#31153D] hover:bg-[#5A246E] text-white gap-2 rounded-xl font-semibold"
                  >
                    <ShoppingBag className="size-4" />
                    <span>افزودن به سبد</span>
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#86748E]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-[#5A246E]" />
                  <span>قابل خرید نقدی و اقساطی با تضمین ثبات قیمت</span>
                </span>
                <a
                  href={product.sourcePostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#5A246E] hover:underline"
                >
                  <Send className="size-3" />
                  <span>مشاهده در کانال تلگرام</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

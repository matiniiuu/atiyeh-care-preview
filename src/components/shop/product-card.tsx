"use client";

import React, { useState } from "react";
import { Star, ShoppingBag, Eye, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Product } from "@/data/products";
import { useApp } from "@/context/app-context";
import { assetUrl, formatPercent, formatToman, toPersianDigits } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart, subscriber } = useApp();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const selectedVariant = product.colorVariants?.[selectedVariantIdx];
  const displayImage = selectedVariant?.image ?? product.image;
  const memberPrice = Math.round(product.price * (1 - product.memberDiscountPercent / 100));

  return (
    <Card className="group flex flex-col overflow-hidden border-[#EAE0E8] bg-white rounded-2xl transition-colors hover:border-[#5A246E]/45">
      <div className="relative aspect-square overflow-hidden bg-[#F5EFF6]">
        <img
          src={assetUrl(displayImage)}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />

        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-start">
          {product.badge && (
            <Badge
              className={
                product.badge === "پیشنهاد ویژه"
                  ? "bg-[#FDF2F4] text-[#97434E] border border-[#F3CCD0]"
                  : product.badge === "قیمت کانال"
                    ? "bg-[#C29B61] text-[#1D0D24] border-0 font-bold"
                    : product.badge === "جدید"
                      ? "bg-[#31153D] text-white border-0"
                      : "bg-white/95 text-[#31153D] border border-[#EAE0E8]"
              }
            >
              {product.badge}
            </Badge>
          )}
        </div>

        <div className="absolute top-3 left-3">
          <Badge className="bg-white/95 text-[#1D0D24] border border-[#EAE0E8] gap-1 text-[11px] font-semibold">
            <Star className="size-3 fill-[#C29B61] text-[#C29B61]" />
            <span className="tabular-nums">{toPersianDigits(product.rating)}</span>
          </Badge>
        </div>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#1D0D24] border border-[#EAE0E8] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all cursor-pointer hover:bg-[#31153D] hover:text-white"
          >
            <Eye className="size-3.5" />
            <span>مشاهده سریع</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 space-y-3">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#86748E]">
            <span className="font-medium text-[#5A246E]">{product.skinHairTag}</span>
            <span>{product.brand}</span>
          </div>
          <h3
            onClick={() => onQuickView?.(product)}
            className={`text-sm font-bold text-[#1D0D24] leading-6 line-clamp-2 ${
              onQuickView ? "cursor-pointer hover:text-[#5A246E] transition-colors" : ""
            }`}
          >
            {product.name}
          </h3>
          <p className="text-xs text-[#5E4B66] line-clamp-2 leading-5">
            {product.shortDesc}
          </p>

          {product.colorVariants && product.colorVariants.length > 0 && (
            <div className="pt-1.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#5E4B66] font-medium truncate">
                  رنگ: <strong className="text-[#31153D]">{selectedVariant?.name}</strong>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {product.colorVariants.map((variant, idx) => {
                  const isActive = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.code}
                      type="button"
                      title={variant.name}
                      aria-label={`انتخاب رنگ ${variant.name}`}
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`size-5 rounded-full border transition-all cursor-pointer ${
                        isActive
                          ? "ring-2 ring-[#31153D] ring-offset-1 border-white scale-110"
                          : "border-[#DDD0DB] hover:scale-105"
                      }`}
                      style={{ backgroundColor: variant.hex }}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] px-3 py-2 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1 text-[#31153D] font-medium">
            <Sparkles className="size-3.5 text-[#C29B61]" />
            <span>مشترکین ({formatPercent(product.memberDiscountPercent)} تخفیف)</span>
          </span>
          <span className="font-bold text-[#5A246E] tabular-nums">{formatToman(memberPrice)}</span>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[11px] text-[#86748E] line-through tabular-nums">
                {formatToman(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-extrabold text-[#1D0D24] tabular-nums">
              {subscriber ? formatToman(memberPrice) : formatToman(product.price)}
            </span>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={() =>
              addToCart(product.id, 1, selectedVariant?.name, selectedVariant?.image)
            }
            className="h-9 px-3.5 bg-[#31153D] hover:bg-[#5A246E] text-white gap-1.5 rounded-xl font-semibold"
          >
            <ShoppingBag className="size-3.5" />
            <span>افزودن</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}

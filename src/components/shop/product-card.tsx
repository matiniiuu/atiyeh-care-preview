"use client";

import React from "react";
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

  const memberPrice = Math.round(product.price * (1 - product.memberDiscountPercent / 100));

  return (
    <Card className="group flex flex-col overflow-hidden border-[#E3EAE7] bg-white rounded-2xl transition-colors hover:border-[#15806B]/40">
      <div className="relative aspect-square overflow-hidden bg-[#F1F5F3]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-start">
          {product.badge && (
            <Badge
              className={
                product.badge === "پیشنهاد ویژه"
                  ? "bg-[#FDF4F6] text-[#B55D6E] border border-[#B55D6E]/25"
                  : product.badge === "جدید"
                    ? "bg-[#0F3D33] text-white border-0"
                    : "bg-white/95 text-[#0F3D33] border border-[#E3EAE7]"
              }
            >
              {product.badge}
            </Badge>
          )}
        </div>

        <div className="absolute top-3 left-3">
          <Badge className="bg-white/95 text-[#0C1F1B] border border-[#E3EAE7] gap-1 text-[11px] font-semibold">
            <Star className="size-3 fill-[#C8A25A] text-[#C8A25A]" />
            <span className="tabular-nums">{toPersianDigits(product.rating)}</span>
          </Badge>
        </div>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#0C1F1B] border border-[#E3EAE7] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all cursor-pointer hover:bg-[#0F3D33] hover:text-white"
          >
            <Eye className="size-3.5" />
            <span>مشاهده سریع</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 space-y-3">
        <div className="space-y-1 flex-1">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#738A84]">
            <span>{product.category}</span>
            <span>{product.brand}</span>
          </div>
          <h3
            onClick={() => onQuickView?.(product)}
            className={cnTitle(Boolean(onQuickView))}
          >
            {product.name}
          </h3>
          <p className="text-xs text-[#4B635D] line-clamp-2 leading-5 pt-0.5">
            {product.shortDesc}
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAF9] border border-[#E3EAE7] px-3 py-2 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1 text-[#0F3D33] font-medium">
            <Sparkles className="size-3.5 text-[#C8A25A]" />
            <span>قیمت مشترکین ({formatPercent(product.memberDiscountPercent)} تخفیف)</span>
          </span>
          <span className="font-bold text-[#15806B] tabular-nums">{formatToman(memberPrice)}</span>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[11px] text-[#738A84] line-through tabular-nums">
                {formatToman(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-extrabold text-[#0C1F1B] tabular-nums">
              {subscriber ? formatToman(memberPrice) : formatToman(product.price)}
            </span>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={() => addToCart(product.id, 1)}
            className="h-9 px-3.5 bg-[#0F3D33] hover:bg-[#15806B] text-white gap-1.5 rounded-xl font-semibold"
          >
            <ShoppingBag className="size-3.5" />
            <span>افزودن</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}

function cnTitle(clickable: boolean) {
  return `text-sm font-bold text-[#0C1F1B] leading-6 line-clamp-2 ${
    clickable ? "cursor-pointer hover:text-[#15806B] transition-colors" : ""
  }`;
}

"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/shop/product-card";
import { ProductDetailDialog } from "@/components/shop/product-detail-dialog";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { useApp } from "@/context/app-context";
import { toPersianDigits } from "@/lib/format";

type SortKey = "bestselling" | "price-asc" | "price-desc" | "rating";

const SORT_LABELS: Record<SortKey, string> = {
  bestselling: "محبوب‌ترین و پرفروش‌ترین",
  "price-asc": "ارزان‌ترین",
  "price-desc": "گران‌ترین",
  rating: "بالاترین امتیاز",
};

function ShopInner({ initialCategory }: { initialCategory: ProductCategory }) {
  const { subscriber } = useApp();

  const [category, setCategory] = useState<ProductCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("bestselling");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const catMatch = category === "همه محصولات" || item.category === category;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.skinType.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.reviewCount - a.reviewCount);

    return sorted;
  }, [category, searchQuery, sortBy]);

  return (
    <div className="pb-16">
      {/* Storefront Header */}
      <section className="border-b border-[#E3EAE7] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-[#FDF4F6] text-[#B55D6E] border border-[#B55D6E]/25 font-semibold">
                بخش دوم • فروشگاه تخصصی مراقبتی، بهداشتی و آرایشی
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0C1F1B]">
                مراقبت اصیل پوست، مو و زیبایی روزانه
              </h1>
              <p className="text-sm text-[#4B635D] leading-7">
                پک‌های روتین پوستی، ضدآفتاب و سرم‌های تخصصی، برس‌های حالت‌دهنده حرفه‌ای و اقلام آرایشی منتخب با تضمین اصالت کالا.
              </p>
            </div>

            {subscriber ? (
              <Card className="p-4 rounded-2xl border-[#15806B]/30 bg-[#F3FAF7] flex items-center gap-3 max-w-sm">
                <div className="size-10 rounded-xl bg-[#0F3D33] text-[#C8A25A] flex items-center justify-center shrink-0">
                  <Sparkles className="size-5" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-[#0F3D33]">
                    تخفیف اختصاصی مشترکین فعال است
                  </p>
                  <p className="text-[#4B635D]">
                    {subscriber.fullName} عزیز، ۱۰ تا ۱۵٪ تخفیف روی همه محصولات برای شما لحاظ شد.
                  </p>
                </div>
              </Card>
            ) : (
              <Card className="p-4 rounded-2xl border-[#E3EAE7] bg-[#F8FAF9] flex items-center justify-between gap-4 max-w-md">
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-[#0C1F1B] flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-[#15806B]" />
                    <span>دارای کارت سلامت آتیه‌کر هستید؟</span>
                  </p>
                  <p className="text-[#4B635D]">
                    با ورود به میز کار مشترکین، قیمت با تخفیف ویژه برایتان فعال می‌شود.
                  </p>
                </div>
                <Button
                  size="sm"
                  render={<Link href="/workbench" />}
                  className="bg-[#0F3D33] hover:bg-[#15806B] text-white shrink-0 gap-1.5 rounded-xl"
                >
                  <UserCheck className="size-3.5" />
                  <span>ورود</span>
                </Button>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <Card className="p-4 rounded-2xl border-[#E3EAE7] bg-white space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="size-4 text-[#738A84] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی محصول، برند یا نوع پوست..."
                className="pr-9 h-10 bg-[#F8FAF9]"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3">
              <span className="text-xs text-[#4B635D] tabular-nums">
                {toPersianDigits(filteredProducts.length)} محصول
              </span>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#4B635D]" />
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortKey)}>
                  <SelectTrigger className="w-48 h-9 bg-[#F8FAF9] border-[#D6E0DC] text-xs">
                    <SelectValue className="text-right">{SORT_LABELS[sortBy]}</SelectValue>
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="bestselling">محبوب‌ترین و پرفروش‌ترین</SelectItem>
                    <SelectItem value="price-asc">ارزان‌ترین</SelectItem>
                    <SelectItem value="price-desc">گران‌ترین</SelectItem>
                    <SelectItem value="rating">بالاترین امتیاز</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#0F3D33] text-white font-semibold"
                    : "bg-[#F8FAF9] text-[#4B635D] border border-[#E3EAE7] hover:bg-[#EDF3F0]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Card>

        {filteredProducts.length === 0 ? (
          <Card className="p-12 text-center rounded-2xl border-[#E3EAE7] bg-white space-y-3">
            <p className="font-bold text-base text-[#0C1F1B]">محصولی با این فیلتر یافت نشد</p>
            <p className="text-xs text-[#738A84]">
              دسته‌بندی را روی «همه محصولات» قرار دهید یا عبارت دیگری جستجو کنید.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setCategory("همه محصولات");
                setSearchQuery("");
              }}
            >
              نمایش همه محصولات
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(item) => setActiveProduct(item)}
              />
            ))}
          </div>
        )}
      </section>

      <ProductDetailDialog
        product={activeProduct}
        open={Boolean(activeProduct)}
        onOpenChange={(open) => !open && setActiveProduct(null)}
      />
    </div>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category") as ProductCategory | null;
  const validInitial =
    paramCat && PRODUCT_CATEGORIES.includes(paramCat) ? paramCat : "همه محصولات";

  return <ShopInner key={validInitial} initialCategory={validInitial} />;
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#4B635D]">
          در حال بارگذاری فروشگاه...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

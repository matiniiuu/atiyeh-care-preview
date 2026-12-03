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
  Send,
  Truck,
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
  CHANNEL_META,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  SKIN_HAIR_TAGS,
  type Product,
  type ProductCategory,
  type SkinHairTag,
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
  const [skinHairFilter, setSkinHairFilter] =
    useState<SkinHairTag>("همه انواع پوست و مو");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("bestselling");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const catMatch = category === "همه محصولات" || item.category === category;
      const tagMatch =
        skinHairFilter === "همه انواع پوست و مو" || item.skinHairTag === skinHairFilter;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        (item.colorVariants?.some((v) => v.name.toLowerCase().includes(q)) ?? false);
      return catMatch && tagMatch && queryMatch;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.reviewCount - a.reviewCount);

    return sorted;
  }, [category, skinHairFilter, searchQuery, sortBy]);

  return (
    <div className="pb-16">
      {/* Storefront Header */}
      <section className="border-b border-[#EAE0E8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-[#FDF2F4] text-[#97434E] border border-[#F3CCD0] font-semibold">
                بخش دوم • فروشگاه تخصصی محصولات گیاهی و معتبر لدورا گلوئلا
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D0D24]">
                {CHANNEL_META.brandName} — مناسب هر نوع پوست و مو با رنگ‌بندی متنوع
              </h1>
              <p className="text-sm text-[#5E4B66] leading-7">
                {CHANNEL_META.slogan}. امکان انتخاب رنگ روی محصولات آرایشی، خرید نقدی یا رزرو اقساطی با تضمین ثبات قیمت و ارسال به سراسر کشور.
              </p>
            </div>

            {subscriber ? (
              <Card className="p-4 rounded-2xl border-[#5A246E]/30 bg-[#F7F1F8] flex items-center gap-3 max-w-sm">
                <div className="size-10 rounded-xl bg-[#31153D] text-[#C29B61] flex items-center justify-center shrink-0">
                  <Sparkles className="size-5" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-[#31153D]">
                    تخفیف اختصاصی مشترکین فعال است
                  </p>
                  <p className="text-[#5E4B66]">
                    {subscriber.fullName} عزیز، ۱۰ تا ۱۵٪ تخفیف روی همه محصولات برایتان فعال شد.
                  </p>
                </div>
              </Card>
            ) : (
              <Card className="p-4 rounded-2xl border-[#EAE0E8] bg-[#FAF7F9] flex items-center justify-between gap-4 max-w-md">
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-[#1D0D24] flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-[#5A246E]" />
                    <span>دارای کارت سلامت گلوئلا هستید؟</span>
                  </p>
                  <p className="text-[#5E4B66]">
                    با ورود به میز کار مشترکین، قیمت با تخفیف ویژه برایتان فعال می‌شود.
                  </p>
                </div>
                <Button
                  size="sm"
                  render={<Link href="/workbench" />}
                  className="bg-[#31153D] hover:bg-[#5A246E] text-white shrink-0 gap-1.5 rounded-xl"
                >
                  <UserCheck className="size-3.5" />
                  <span>ورود</span>
                </Button>
              </Card>
            )}
          </div>

          {/* Purchase Terms Strip from Channel Post #1148 & #138 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="rounded-xl border border-[#EAE0E8] bg-[#FAF7F9] px-4 py-3 flex items-center gap-2.5 text-[#31153D]">
              <Truck className="size-4 text-[#5A246E] shrink-0" />
              <span>{CHANNEL_META.purchaseTerms.cash}</span>
            </div>
            <div className="rounded-xl border border-[#EAE0E8] bg-[#F7F1F8] px-4 py-3 flex items-center gap-2.5 text-[#31153D]">
              <Sparkles className="size-4 text-[#C29B61] shrink-0" />
              <span>{CHANNEL_META.purchaseTerms.installment}</span>
            </div>
            <a
              href={CHANNEL_META.telegramOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#DDD0DB] bg-white px-4 py-3 flex items-center justify-between gap-2 text-[#5A246E] font-bold hover:bg-[#31153D] hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Send className="size-4" />
                <span>مشاوره رایگان پوست و مو در تلگرام</span>
              </span>
              <span dir="ltr">{CHANNEL_META.telegramHandle}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <Card className="p-4 sm:p-5 rounded-2xl border-[#EAE0E8] bg-white space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="size-4 text-[#86748E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی محصول لدورا، کد رنگ (LS06)، ترکیب موثر..."
                className="pr-9 h-10 bg-[#FAF7F9]"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3">
              <span className="text-xs font-semibold text-[#5E4B66] tabular-nums">
                نمایش {toPersianDigits(filteredProducts.length)} از {toPersianDigits(PRODUCTS.length)} محصول
              </span>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#5E4B66]" />
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortKey)}>
                  <SelectTrigger className="w-48 h-9 bg-[#FAF7F9] border-[#DDD0DB] text-xs">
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

          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    category === cat
                      ? "bg-[#31153D] text-white font-semibold"
                      : "bg-[#FAF7F9] text-[#5E4B66] border border-[#EAE0E8] hover:bg-[#F3ECF4]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#EAE0E8]">
              <span className="text-[11px] font-bold text-[#5E4B66] ml-1">
                نوع پوست و مو:
              </span>
              {SKIN_HAIR_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSkinHairFilter(tag)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                    skinHairFilter === tag
                      ? "bg-[#F3ECF4] text-[#31153D] font-bold border border-[#5A246E]/35"
                      : "bg-white text-[#5E4B66] border border-[#EAE0E8] hover:bg-[#FAF7F9]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {filteredProducts.length === 0 ? (
          <Card className="p-12 text-center rounded-2xl border-[#EAE0E8] bg-white space-y-3">
            <p className="font-bold text-base text-[#1D0D24]">محصولی با این فیلتر یافت نشد</p>
            <p className="text-xs text-[#86748E]">
              دسته‌بندی یا فیلتر نوع پوست و مو را تغییر دهید.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setCategory("همه محصولات");
                setSkinHairFilter("همه انواع پوست و مو");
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
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#5E4B66]">
          در حال بارگذاری فروشگاه...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

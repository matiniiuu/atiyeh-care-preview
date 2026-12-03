"use client";

import React, { useMemo, useState } from "react";
import {
  LogIn,
  LogOut,
  Eye,
  EyeOff,
  ShieldCheck,
  Wallet,
  CalendarClock,
  FileCheck2,
  Receipt,
  Search,
  PhoneCall,
  Users,
  Sparkles,
  UserCircle2,
  KeyRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { DigitalMemberCard } from "@/components/workbench/digital-member-card";
import { DEMO_SUBSCRIBERS, type UsageRecord } from "@/data/insurance";
import { useApp } from "@/context/app-context";
import { formatPercent, formatToman, toPersianDigits } from "@/lib/format";

export default function WorkbenchPage() {
  const { subscriber, isHydrated, login, logout, openPhoneReferral } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [historySearch, setHistorySearch] = useState("");
  const [historyCategory, setHistoryCategory] = useState("همه");
  const [selectedReceipt, setSelectedReceipt] = useState<UsageRecord | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const result = login(username, password);
    if (!result.ok) {
      setLoginError(result.error ?? "ورود ناموفق بود.");
    }
  };

  const quickDemoLogin = (demoUser: string, demoPass: string) => {
    setUsername(demoUser);
    setPassword(demoPass);
    setLoginError(null);
    login(demoUser, demoPass);
  };

  const historyCategories = useMemo(() => {
    if (!subscriber) return ["همه"];
    const unique = Array.from(new Set(subscriber.usageHistory.map((r) => r.category)));
    return ["همه", ...unique];
  }, [subscriber]);

  const filteredHistory = useMemo(() => {
    if (!subscriber) return [];
    const q = historySearch.trim().toLowerCase();
    return subscriber.usageHistory.filter((rec) => {
      const catOk = historyCategory === "همه" || rec.category === historyCategory;
      const qOk =
        !q ||
        rec.centerName.toLowerCase().includes(q) ||
        rec.service.toLowerCase().includes(q) ||
        rec.trackingCode.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [subscriber, historySearch, historyCategory]);

  const totalSaved = useMemo(() => {
    if (!subscriber) return 0;
    return subscriber.usageHistory.reduce((sum, rec) => sum + rec.savedAmount, 0);
  }, [subscriber]);

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#5E4B66]">
        در حال آماده‌سازی میز کار...
      </div>
    );
  }

  if (!subscriber) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Card className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border-[#EAE0E8] bg-white space-y-6">
            <div className="space-y-2">
              <Badge className="bg-[#F3ECF4] text-[#31153D] border-0 font-semibold">
                میز کار اختصاصی مشترکین گلوئلا
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D0D24]">
                ورود به میز کار مشترکین
              </h1>
              <p className="text-sm text-[#5E4B66] leading-7">
                با نام کاربری و رمز عبور خود وارد شوید تا سوابق مراجعات به پزشکان و مراکز، میزان تخفیف و صرفه‌جویی، کارت دیجیتال و وضعیت بیمه‌نامه‌ها را مشاهده کنید.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="wb-username" className="text-xs font-semibold text-[#1D0D24]">
                  نام کاربری
                </Label>
                <div className="relative">
                  <UserCircle2 className="size-4 text-[#86748E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    id="wb-username"
                    dir="ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="ali.rezai"
                    className="pr-9 h-11 bg-[#FAF7F9] text-left"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="wb-password" className="text-xs font-semibold text-[#1D0D24]">
                  رمز عبور
                </Label>
                <div className="relative">
                  <KeyRound className="size-4 text-[#86748E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    id="wb-password"
                    dir="ltr"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="pr-9 pl-10 h-11 bg-[#FAF7F9] text-left"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#86748E] hover:text-[#1D0D24]"
                    aria-label={showPassword ? "پنهان کردن رمز" : "نمایش رمز"}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C53944]/30 bg-[#FDF4F5] px-3.5 py-2.5 text-xs font-medium text-[#C53944]"
                >
                  {loginError}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-11 bg-[#31153D] hover:bg-[#5A246E] text-white font-bold rounded-xl gap-2 text-sm"
              >
                <LogIn className="size-4" />
                <span>ورود به میز کار و مشاهده سوابق</span>
              </Button>
            </form>

            <div className="pt-2 border-t border-[#EAE0E8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E4B66]">
              <span>هنوز اشتراک یا نام کاربری ندارید؟</span>
              <button
                type="button"
                onClick={() => openPhoneReferral("درخواست ثبت‌نام و دریافت نام کاربری")}
                className="font-bold text-[#5A246E] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <PhoneCall className="size-3.5" />
                <span>تماس با شماره‌های ثبت‌شده برای صدور</span>
              </button>
            </div>
          </Card>

          <Card className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border-[#EAE0E8] bg-[#31153D] text-white flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C29B61]">
                <Sparkles className="size-4" />
                <span>دسترسی سریع پیش‌نمایش</span>
              </div>
              <h2 className="text-lg font-extrabold">حساب‌های آزمایشی آماده بررسی</h2>
              <p className="text-xs text-white/75 leading-6">
                برای مشاهده محیط واقعی میز کار مشترکین، سوابق مراجعات و بیمه‌نامه‌ها می‌توانید نام کاربری را وارد کنید یا با یک کلیک وارد شوید:
              </p>

              <div className="space-y-3 pt-2">
                {DEMO_SUBSCRIBERS.map((demo) => (
                  <div
                    key={demo.username}
                    className="rounded-xl border border-white/15 bg-white/8 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-white">{demo.fullName}</p>
                        <p className="text-[11px] text-white/70">{demo.planName}</p>
                      </div>
                      <Badge className="bg-[#C29B61] text-[#1D0D24] border-0 text-[11px] font-bold">
                        {toPersianDigits(demo.usageHistory.length)} سابقه
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-black/25 rounded-lg p-2.5">
                      <div>
                        <span className="text-white/60 block">نام کاربری:</span>
                        <span dir="ltr" className="font-bold text-white tabular-nums">
                          {demo.username}
                        </span>
                      </div>
                      <div>
                        <span className="text-white/60 block">رمز عبور:</span>
                        <span dir="ltr" className="font-bold text-white tabular-nums">
                          {demo.password}
                        </span>
                      </div>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() => quickDemoLogin(demo.username, demo.password)}
                      className="w-full h-9 bg-white text-[#31153D] hover:bg-[#F3ECF4] font-bold rounded-lg text-xs"
                    >
                      تکمیل خودکار و ورود به میز کار {demo.fullName}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-white/60 leading-5">
              اطلاعات این صفحه جهت پیش‌نمایش تعاملی میز کار مشترکین طراحی شده است.
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <Card className="p-5 sm:p-6 rounded-2xl border-[#EAE0E8] bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Avatar className="size-12 border border-[#5A246E]/30">
              <AvatarFallback className="bg-[#31153D] text-[#C29B61] font-extrabold text-base">
                {subscriber.fullName.slice(0, 1)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-[#1D0D24]">
                  میز کار {subscriber.fullName}
                </h1>
                <Badge className="bg-[#F3ECF4] text-[#31153D] border border-[#5A246E]/25 text-xs">
                  اشتراک فعال
                </Badge>
              </div>
              <p className="text-xs text-[#5E4B66]">
                طرح: <strong>{subscriber.planName}</strong> • کد اشتراک:{" "}
                <span dir="ltr" className="font-semibold tabular-nums">
                  {subscriber.memberCode}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => openPhoneReferral(`پشتیبانی مشترک ${subscriber.memberCode}`)}
              className="h-9 rounded-xl border-[#DDD0DB] gap-1.5 text-xs"
            >
              <PhoneCall className="size-3.5 text-[#5A246E]" />
              <span>تماس با پشتیبانی</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={logout}
              className="h-9 rounded-xl border-[#DDD0DB] text-[#C53944] hover:bg-[#FDF4F5] gap-1.5 text-xs"
            >
              <LogOut className="size-3.5" />
              <span>خروج</span>
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5">
          <DigitalMemberCard subscriber={subscriber} />
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs text-[#5E4B66]">
              <span>مجموع صرفه‌جویی تا امروز</span>
              <Wallet className="size-4 text-[#5A246E]" />
            </div>
            <p className="text-2xl font-extrabold text-[#31153D] tabular-nums">
              {formatToman(totalSaved)}
            </p>
            <p className="text-[11px] text-[#86748E]">محاسبه‌شده از مجموع تخفیف‌های دریافتی</p>
          </Card>

          <Card className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs text-[#5E4B66]">
              <span>تعداد مراجعات ثبت‌شده</span>
              <Receipt className="size-4 text-[#5A246E]" />
            </div>
            <p className="text-2xl font-extrabold text-[#1D0D24] tabular-nums">
              {toPersianDigits(subscriber.usageHistory.length)} مراجعه
            </p>
            <p className="text-[11px] text-[#86748E]">استفاده نامحدود نزد پزشکان طرف قرارداد</p>
          </Card>

          <Card className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs text-[#5E4B66]">
              <span>اعتبار باقی‌مانده کارت</span>
              <CalendarClock className="size-4 text-[#C29B61]" />
            </div>
            <p className="text-2xl font-extrabold text-[#1D0D24] tabular-nums">
              {toPersianDigits(subscriber.daysRemaining)} روز
            </p>
            <p className="text-[11px] text-[#86748E]">انقضا: {subscriber.expiryDate}</p>
          </Card>

          <Card className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs text-[#5E4B66]">
              <span>بیمه‌نامه‌ها و اعضای تحت پوشش</span>
              <FileCheck2 className="size-4 text-[#5A246E]" />
            </div>
            <p className="text-2xl font-extrabold text-[#1D0D24] tabular-nums">
              {toPersianDigits(subscriber.insurancePolicies.length)} بیمه •{" "}
              {toPersianDigits(subscriber.coveredMembers.length)} نفر
            </p>
            <p className="text-[11px] text-[#86748E]">فعال و قابل پیگیری در همین میز کار</p>
          </Card>
        </div>
      </div>

      <Tabs defaultValue="history" className="space-y-5">
        <TabsList className="bg-white border border-[#EAE0E8] p-1 rounded-xl h-auto flex-wrap">
          <TabsTrigger
            value="history"
            className="rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#31153D] data-[state=active]:text-white"
          >
            سوابق مراجعات و تخفیف‌ها ({toPersianDigits(subscriber.usageHistory.length)})
          </TabsTrigger>
          <TabsTrigger
            value="policies"
            className="rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#31153D] data-[state=active]:text-white"
          >
            سوابق بیمه‌نامه‌ها ({toPersianDigits(subscriber.insurancePolicies.length)})
          </TabsTrigger>
          <TabsTrigger
            value="profile"
            className="rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold data-[state=active]:bg-[#31153D] data-[state=active]:text-white"
          >
            اطلاعات اشتراک و اعضای خانواده
          </TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="space-y-4">
          <Card className="p-4 sm:p-5 rounded-2xl border-[#EAE0E8] bg-white space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="size-4 text-[#86748E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="جستجو در نام پزشک/مرکز، خدمت یا کد رهگیری..."
                  className="pr-9 h-9 bg-[#FAF7F9]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {historyCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setHistoryCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      historyCategory === cat
                        ? "bg-[#31153D] text-white"
                        : "bg-[#FAF7F9] text-[#5E4B66] border border-[#EAE0E8] hover:bg-[#F3ECF4]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#EAE0E8] overflow-hidden">
              <Table>
                <TableHeader className="bg-[#FAF7F9]">
                  <TableRow>
                    <TableHead className="text-right font-bold text-[#1D0D24]">تاریخ</TableHead>
                    <TableHead className="text-right font-bold text-[#1D0D24]">مرکز / پزشک و خدمت</TableHead>
                    <TableHead className="text-right font-bold text-[#1D0D24]">مبلغ کل</TableHead>
                    <TableHead className="text-right font-bold text-[#1D0D24]">تخفیف</TableHead>
                    <TableHead className="text-right font-bold text-[#1D0D24]">پرداختی شما</TableHead>
                    <TableHead className="text-right font-bold text-[#1D0D24]">وضعیت</TableHead>
                    <TableHead className="text-left font-bold text-[#1D0D24]">رسید</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredHistory.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-xs text-[#86748E]">
                        موردی با فیلتر انتخاب‌شده یافت نشد.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredHistory.map((rec) => (
                      <TableRow key={rec.id} className="hover:bg-[#FAF7F9]">
                        <TableCell className="text-xs font-medium tabular-nums whitespace-nowrap">
                          {rec.date}
                        </TableCell>
                        <TableCell className="min-w-[220px]">
                          <p className="text-xs font-bold text-[#1D0D24]">{rec.centerName}</p>
                          <p className="text-[11px] text-[#5E4B66] mt-0.5">{rec.service}</p>
                        </TableCell>
                        <TableCell className="text-xs text-[#86748E] tabular-nums whitespace-nowrap">
                          {formatToman(rec.originalAmount)}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          <Badge className="bg-[#F3ECF4] text-[#31153D] border-0 font-bold text-[11px] tabular-nums">
                            {formatPercent(rec.discountPercent)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs font-bold text-[#31153D] tabular-nums whitespace-nowrap">
                          {formatToman(rec.paidAmount)}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          <Badge
                            variant="outline"
                            className={
                              rec.status === "در حال بررسی"
                                ? "border-[#C29B61] text-[#8B6B2B] bg-[#FFFBEB] text-[11px]"
                                : "border-[#5A246E]/30 text-[#5A246E] bg-[#F7F1F8] text-[11px]"
                            }
                          >
                            {rec.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-left">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedReceipt(rec)}
                            className="h-8 text-xs text-[#5A246E] hover:text-[#31153D]"
                          >
                            جزئیات
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="policies">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {subscriber.insurancePolicies.map((pol) => (
              <Card
                key={pol.id}
                className="p-5 rounded-2xl border-[#EAE0E8] bg-white flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <Badge
                      className={
                        pol.status === "فعال"
                          ? "bg-[#F3ECF4] text-[#31153D] border-0"
                          : "bg-[#FFFBEB] text-[#8B6B2B] border border-[#C29B61]/40"
                      }
                    >
                      {pol.status}
                    </Badge>
                    <span dir="ltr" className="text-[11px] text-[#86748E] tabular-nums">
                      {pol.policyNumber}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1D0D24]">{pol.title}</h3>
                    <p className="text-xs text-[#5E4B66] mt-1">{pol.insurer}</p>
                  </div>
                  <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-3 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#86748E]">سقف تعهد:</span>
                      <span className="font-semibold text-[#1D0D24]">{pol.coverageCap}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#86748E]">تاریخ اعتبار:</span>
                      <span className="font-semibold text-[#1D0D24] tabular-nums">
                        {pol.startDate} تا {pol.endDate}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => openPhoneReferral(`تمدید / پیگیری ${pol.title}`)}
                  className="w-full h-9 rounded-xl border-[#DDD0DB] text-xs font-semibold gap-1.5"
                >
                  <PhoneCall className="size-3.5 text-[#5A246E]" />
                  <span>تماس با کارشناس بیمه‌نامه</span>
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="profile">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 p-6 rounded-2xl border-[#EAE0E8] bg-white space-y-4">
              <div className="flex items-center gap-2 text-[#31153D]">
                <ShieldCheck className="size-5 text-[#5A246E]" />
                <h3 className="text-base font-bold">مشخصات صاحب اشتراک</h3>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-[#EAE0E8]">
                  <span className="text-[#86748E]">نام و نام خانوادگی</span>
                  <span className="font-bold text-[#1D0D24]">{subscriber.fullName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EAE0E8]">
                  <span className="text-[#86748E]">نام کاربری</span>
                  <span dir="ltr" className="font-semibold text-[#1D0D24]">
                    {subscriber.username}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EAE0E8]">
                  <span className="text-[#86748E]">کد ملی</span>
                  <span dir="ltr" className="font-semibold text-[#1D0D24] tabular-nums">
                    {subscriber.nationalCode}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EAE0E8]">
                  <span className="text-[#86748E]">تلفن همراه</span>
                  <span dir="ltr" className="font-semibold text-[#1D0D24] tabular-nums">
                    {subscriber.mobile}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#86748E]">تاریخ صدور / انقضا</span>
                  <span className="font-semibold text-[#1D0D24] tabular-nums">
                    {subscriber.issueDate} — {subscriber.expiryDate}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="lg:col-span-7 p-6 rounded-2xl border-[#EAE0E8] bg-white space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#31153D]">
                  <Users className="size-5 text-[#5A246E]" />
                  <h3 className="text-base font-bold">اعضای تحت پوشش کارت</h3>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => openPhoneReferral("افزودن عضو جدید به کارت")}
                  className="h-8 text-xs rounded-lg border-[#DDD0DB]"
                >
                  درخواست افزودن عضو
                </Button>
              </div>

              <div className="space-y-2.5">
                {subscriber.coveredMembers.map((member) => (
                  <div
                    key={member.nationalCode}
                    className="flex items-center justify-between rounded-xl border border-[#EAE0E8] bg-[#FAF7F9] px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#1D0D24]">{member.name}</p>
                      <p className="text-[11px] text-[#5E4B66] mt-0.5">{member.relation}</p>
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] text-[#86748E]">کد ملی</span>
                      <span dir="ltr" className="font-semibold text-[#1D0D24] tabular-nums">
                        {member.nationalCode}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(selectedReceipt)}
        onOpenChange={(open) => !open && setSelectedReceipt(null)}
      >
        <DialogContent className="sm:max-w-md border-[#EAE0E8] bg-white">
          {selectedReceipt && (
            <>
              <DialogHeader className="text-right pl-6">
                <DialogTitle className="text-base font-extrabold text-[#1D0D24]">
                  جزئیات سابقه مراجعه و تخفیف
                </DialogTitle>
                <DialogDescription className="text-xs text-[#5E4B66]">
                  کد رهگیری:{" "}
                  <span dir="ltr" className="font-bold text-[#5A246E] tabular-nums">
                    {selectedReceipt.trackingCode}
                  </span>
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 text-xs pt-2">
                <div className="rounded-xl bg-[#FAF7F9] border border-[#EAE0E8] p-3.5 space-y-1">
                  <p className="font-bold text-sm text-[#1D0D24]">{selectedReceipt.centerName}</p>
                  <p className="text-[#5E4B66]">{selectedReceipt.service}</p>
                  <p className="text-[11px] text-[#86748E]">
                    دسته‌بندی: {selectedReceipt.category} • تاریخ: {selectedReceipt.date}
                  </p>
                </div>

                <div className="space-y-2 px-1">
                  <div className="flex justify-between text-[#5E4B66]">
                    <span>تعرفه آزاد خدمت</span>
                    <span className="tabular-nums">{formatToman(selectedReceipt.originalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-[#5A246E] font-semibold">
                    <span>تخفیف کارت سلامت ({formatPercent(selectedReceipt.discountPercent)})</span>
                    <span className="tabular-nums">
                      {formatToman(selectedReceipt.savedAmount)} −
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm font-extrabold text-[#31153D]">
                    <span>مبلغ نهایی پرداخت‌شده</span>
                    <span className="tabular-nums">{formatToman(selectedReceipt.paidAmount)}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

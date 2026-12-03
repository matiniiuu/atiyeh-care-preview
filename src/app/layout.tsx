import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/app-context";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { PhoneReferralDialog } from "@/components/insurance/phone-referral-dialog";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "گلوئلا لدورا | کارت تخفیف سلامت، پزشکان طرف قرارداد و فروشگاه مراقبتی",
  description:
    "سامانه جامع کارت تخفیف درمانی، بانک پزشکان طرف قرارداد و میز کار مشترکین همراه با فروشگاه تخصصی محصولات گیاهی مراقبتی و آرایشی لدورا گلوئلا.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen flex flex-col bg-[#FAF7F9] text-[#1D0D24]">
        <AppProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <PhoneReferralDialog />
        </AppProvider>
      </body>
    </html>
  );
}

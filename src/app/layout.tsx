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
  title: "آتیه‌کر | کارت تخفیف سلامت، بیمه و فروشگاه مراقبتی و آرایشی",
  description:
    "پلتفرم یکپارچه دریافت کارت تخفیف درمانی و بیمه، میز کار سوابق مشترکین و فروشگاه محصولات مراقبتی، بهداشتی و آرایشی.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#0C1F1B]">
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

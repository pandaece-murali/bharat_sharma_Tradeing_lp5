import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Traders Trusted Academy | Learn Wave Analysis, SMC & Gold Trading with Bharat Sharma",
  description:
    "Join 5,000+ successful traders worldwide. Master Wave Analysis, Liquidity Concepts, Smart Money Concepts, and Prop-Firm Preparation with Bharat Sharma.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col bg-[#080808] text-white font-sans">
        {children}
      </body>
    </html>
  );
}

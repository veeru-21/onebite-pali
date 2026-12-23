import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Providers from "@/components/shared/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "One Bite by burger mart | 100% Pure Veg in Pali",
  description:
    "100% Pure Veg Burgers, Pan Pizzas, Shakes & More. Order online or visit us near Shivaji Circle, College Road, Pali, Rajasthan.",
  keywords: "One Bite, burger mart, pure veg, Pali, Rajasthan, burgers, pizza",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-body antialiased`}>
        <Providers>
          {children}
        </Providers>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#18181B",
              color: "#fff",
              borderRadius: "12px",
            },
            success: {
              iconTheme: { primary: "#22C55E", secondary: "#fff" },
            },
          }}
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import { SearchProvider } from "@/contexts/SearchContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/components/ToastNotification";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Purelogic R&D - Электроника, ПО и комплектующие для станков с ЧПУ",
  description: "Purelogic R&D занимается разработкой электроники, систем автоматизации, программного обеспечения и комплектующих для станков с ЧПУ и 3D принтеров.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <ToastProvider>
          <AuthProvider>
            <SearchProvider>
              <CartProvider>
                {children}
              </CartProvider>
            </SearchProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

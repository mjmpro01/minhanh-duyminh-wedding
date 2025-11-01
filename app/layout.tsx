import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import QRChatBubble from "@/components/QRChatBubble";
import BackgroundMusic from "@/components/BackgroundMusic";
import { Dancing_Script, Playfair_Display } from 'next/font/google';

export const metadata: Metadata = {
  title: "Thư mời cưới Duy Minh & Minh Anh",
  description: "Join us for our special day",
  
};

const dancing = Dancing_Script({
  subsets: ['latin', 'vietnamese'], // Thêm 'vietnamese' để hỗ trợ tiếng Việt
  weight: '700',
  variable: '--font-dancing', // Tên biến CSS
})

const playfair = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '700'],
  variable: '--font-playfair', // Tên biến CSS
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${dancing.variable} ${playfair.variable}`}>
      <body className="bg-background text-foreground font-body"> 
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 py-8 text-center text-sm text-gray-600 border-t border-pink-100">
          <p className="font-display">&copy; 2025 Minh Anh & Duy Minh Wedding. All rights reserved.</p>
        </footer>
        <QRChatBubble />
        <BackgroundMusic />
      </body>
    </html>
  );
}

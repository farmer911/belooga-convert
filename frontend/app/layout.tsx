import type { Metadata } from 'next';
import './globals.css';
import QueryProvider from "@/components/providers/QueryProvider";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Beloga | The Premium CV & Expert Network',
  description: 'Radical resume building and expert escrow platform.',
};

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background font-sans antialiased text-foreground selection:bg-brand-acid selection:text-black flex flex-col min-h-screen`}>
        <QueryProvider>
          <Header />
          <main className="flex-1 mt-[70px]">
            {children}
          </main>
          <Footer />
          <Toaster richColors position="top-center" />
        </QueryProvider>
      </body>
    </html>
  );
}

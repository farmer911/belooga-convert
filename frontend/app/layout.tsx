import type { Metadata } from 'next';
import './globals.css';
import QueryProvider from "@/components/providers/QueryProvider";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Beloga | The Premium CV & Expert Network',
  description: 'Radical resume building and expert escrow platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background font-sans antialiased text-foreground selection:bg-brand-acid selection:text-black`}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}

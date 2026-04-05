import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FounderFlow',
  description: 'The Independent Agency Hub for High-Performance Founders.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.className} bg-[#0B0B0B] text-[#DCC9A9] selection:bg-[#B83A2D] selection:text-white`}>
        {children}
      </body>
    </html>
  );
}

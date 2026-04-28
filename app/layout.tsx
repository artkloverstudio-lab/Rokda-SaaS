import type {Metadata} from 'next';
import { Inter, Manrope, Instrument_Serif, Geist } from 'next/font/google';
import './globals.css';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist', // using Inter as Geist replacement for now
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const instrument = Instrument_Serif({
  weight: "400",
  subsets: ['latin'],
  variable: '--font-instrument',
});

export const metadata: Metadata = {
  title: 'ROKDA - Financial Awareness for Software',
  description: 'Track cost, understand profit, and build sustainably with ROKDA.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("scroll-smooth", "dark", "no-scrollbar", inter.variable, manrope.variable, instrument.variable, "font-sans", geist.variable)}>
      <body className="min-h-screen overflow-x-hidden selection:bg-white selection:text-black text-white font-sans relative no-scrollbar" suppressHydrationWarning>
        <div className="fixed grid-lines w-full h-[100vh] top-0 right-0 left-0 pointer-events-none z-0 border-none bg-black"></div>
        {children}
      </body>
    </html>
  );
}

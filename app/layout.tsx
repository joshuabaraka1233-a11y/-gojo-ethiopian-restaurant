import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GOJO | Ethiopian Traditional Restaurant',
  description: 'A website concept demonstration for Gojo Ethiopian Traditional Restaurant in Gigiri, Nairobi.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

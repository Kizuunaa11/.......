import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'surat untuk kamu',
  description: 'Sebuah surat digital intim dengan pesan tulus dan hangat.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

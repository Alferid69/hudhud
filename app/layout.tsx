import type { Metadata } from 'next';
import './globals.css';
import Navbar from './_components/Navbar';

export const metadata: Metadata = {
  title: 'WorkForcePro',
  description: 'Find the perfect skilled worker',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen font-sans">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
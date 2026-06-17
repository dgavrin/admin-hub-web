/* eslint-disable import/no-unassigned-import */
import { Inter, Montserrat } from 'next/font/google';

import { StoreProvider } from '@app/providers';

import type { Metadata } from 'next';

import '@shared/globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'Admin Hub',
  description: 'User management application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}

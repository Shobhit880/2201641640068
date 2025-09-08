import * as React from 'react';
import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import AppTheme from './theme';
import './globals.css';

export const metadata: Metadata = {
  title: 'URL Shortener',
  description: 'React/Next.js frontend with MUI and logging'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider /* options={{ key: 'css', enableCssLayer: true }} */>
          <AppTheme>{children}</AppTheme>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

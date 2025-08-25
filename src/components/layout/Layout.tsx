'use client';

import { useState } from 'react';
import { Email, Footer, Header, Loader, Social } from '@/components';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isLoading, setIsLoading] = useState(true);
  return (
    <>
      {isLoading ? (
        <Loader finishLoading={() => setIsLoading(false)} />
      ) : (
        <div className="flex min-h-screen flex-col">
          <Header />
          <Social />
          <Email />
          <div id="content">
            {children}
            <Footer />
          </div>
        </div>
      )}
    </>
  );
}

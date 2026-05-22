'use client';

import { usePathname } from 'next/navigation';
import React from 'react';
import clsx from 'clsx';

const UiContextProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const grPages = ['/', '/auth'];
  const isGradient = grPages.includes(pathname);

  return (
    <>
      <main
        className={`${clsx(isGradient && 'bg-gradient-hero w-full', !isGradient && 'pt-20')}`}
      >
        {children}
      </main>
    </>
  );
};

export default UiContextProvider;

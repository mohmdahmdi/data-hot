'use client';

import { usePathname } from 'next/navigation';
import React from 'react';
import clsx from 'clsx';

const UiContextProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isRoot = pathname === '/';

  return (
    <>
      <main className={`pt-20 ${clsx(isRoot && 'bg-gradient-hero w-full', !isRoot && 'pt-20')}`}>
        {children}
      </main>
    </>
  );
};

export default UiContextProvider;

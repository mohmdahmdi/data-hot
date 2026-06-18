'use client';

import React, { useEffect, useState } from 'react';
import BreadCrumbs from './BreadCrumbs';
import BreadCrumbsItem from './BreadCrumbsItem';
import UserSection from './UserSection';
import Notification from './Notification';
import SearchSection from './SearchSection';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const TopBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const path = usePathname();

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 0) {
        setIsVisible(false);
      }
      // Scroll up
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);

      // Cleanup listener on component unmount
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);
  return (
    <div
      className={`sticky top-0 w-full right-0 shadow-md z-50 transition-property-[transform,background-color] duration-300 ease-in-out  ${clsx(
        isVisible ? 'translate-y-0' : '-translate-y-full',
      )} w-full h-11 bg-white px-4 shadow-sm flex justify-between items-center`}
    >
      <BreadCrumbs>
        <BreadCrumbsItem title="DataHot" />
        <BreadCrumbsItem title="Contributing" />
        <BreadCrumbsItem title="Active Contributions" active />
      </BreadCrumbs>
      <div className="flex items-center gap-x-3">
        <SearchSection />
        <Notification />
        <UserSection username="j.chen" />
      </div>
    </div>
  );
};

export default TopBar;

// components/Navbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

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
    <nav
      className={`fixed top-0 left-0 right-0 shadow-md z-50 transition-property-[transform,background-color] duration-300 ease-in-out border-b border-neutral-200/20 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${lastScrollY < 100 ? 'bg-transparent shadow-none' : 'bg-neutral-700 border-none'}`}
    >
      <div className="px-6 max-w-420 mx-auto py-5">
        <div className="flex justify-between items-center">
          <div className="hidden md:flex space-x-8">
            <Link href="/dataset" className="">
              Datasets
            </Link>
            <Link href="/about" className="">
              About
            </Link>
            <Link href="/services" className="">
              Services
            </Link>
            <Link href="/contact" className="">
              Contact
            </Link>
          </div>
          <div className="text-xl font-bold">
            <Link href="/">Logo</Link>
          </div>

          <button className="md:hidden text-gray-100 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

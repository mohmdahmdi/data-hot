'use client';

import React, { useEffect, useMemo, useState } from 'react';
import BreadCrumbs from './BreadCrumbs';
import BreadCrumbsItem from './BreadCrumbsItem';
import UserSection from './UserSection';
import Notification from './Notification';
import SearchSection from './SearchSection';
import ThemeToggle from './ThemeToggle';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { useBreadcrumbContext } from './BreadcrumbContext';
import { isKnownSegment, isUuidLike, labelForSegment } from './breadcrumbLabels';

const HOME_CRUMB = { title: 'DataHot', href: '/dashboard' };

const TopBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const path = usePathname();
  const { override } = useBreadcrumbContext();

  const crumbs = useMemo(() => {
    const segments = path.split('/').filter(Boolean);

    const trail = segments.map((segment, index) => {
      const isLast = index === segments.length - 1;
      const known = isKnownSegment(segment);
      const looksLikeId = isUuidLike(segment);

      let title = labelForSegment(segment);
      let mono = false;

      if (isLast && !known) {
        // Unknown last segment is a dynamic route param (dataset id, username, etc.) —
        // prefer the real entity name a page has set via useBreadcrumb, falling back to the raw param.
        title = override?.label ?? segment;
        mono = override?.mono ?? true;
      } else if (!known && looksLikeId) {
        // A raw id in a middle segment (e.g. /datasets/{id}/forms) has no page-level override
        // available — show it verbatim in mono rather than mangling it through the label fallback.
        title = segment;
        mono = true;
      }

      return {
        title,
        mono,
        href: '/' + segments.slice(0, index + 1).join('/'),
        active: isLast,
      };
    });

    if (trail.length === 0) {
      return [{ ...HOME_CRUMB, active: true, mono: false }];
    }

    return [{ ...HOME_CRUMB, active: false, mono: false }, ...trail];
  }, [path, override]);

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
      )} w-full h-11 bg-surface px-4 shadow-sm flex justify-between items-center`}
    >
      <BreadCrumbs>
        {crumbs.map((crumb, index) => (
          <BreadCrumbsItem
            key={`${crumb.href}-${index}`}
            title={crumb.title}
            href={crumb.href}
            active={crumb.active}
            mono={crumb.mono}
          />
        ))}
      </BreadCrumbs>
      <div className="flex items-center gap-x-3">
        <SearchSection />
        <ThemeToggle />
        <Notification />
        <UserSection />
      </div>
    </div>
  );
};

export default TopBar;

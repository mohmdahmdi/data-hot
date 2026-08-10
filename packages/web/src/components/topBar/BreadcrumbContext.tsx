'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type BreadcrumbOverride = { label: string; mono: boolean };

type BreadcrumbContextValue = {
  override: BreadcrumbOverride | null;
  setOverride: (override: BreadcrumbOverride | null) => void;
};

const BreadcrumbContext = createContext<BreadcrumbContextValue | null>(null);

export const BreadcrumbProvider = ({ children }: { children: React.ReactNode }) => {
  const [override, setOverride] = useState<BreadcrumbOverride | null>(null);
  const value = useMemo(() => ({ override, setOverride }), [override]);

  return <BreadcrumbContext.Provider value={value}>{children}</BreadcrumbContext.Provider>;
};

export const useBreadcrumbContext = () => {
  const ctx = useContext(BreadcrumbContext);
  if (!ctx) throw new Error('useBreadcrumbContext must be used within a BreadcrumbProvider');
  return ctx;
};

/**
 * Lets a page swap the raw route param (e.g. a dataset or user id) shown in the
 * last breadcrumb for the entity's real name once it has loaded.
 */
export const useBreadcrumb = (label: string | null | undefined, options?: { mono?: boolean }) => {
  const { setOverride } = useBreadcrumbContext();
  const mono = options?.mono ?? true;

  useEffect(() => {
    if (!label) {
      setOverride(null);
      return;
    }
    setOverride({ label, mono });
    return () => setOverride(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [label, mono]);
};

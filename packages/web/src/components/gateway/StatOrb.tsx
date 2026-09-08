'use client';

import { ReactNode } from 'react';

const StatOrb = ({ label, value, icon }: { label: string; value: ReactNode; icon: ReactNode }) => (
  <div className="relative overflow-hidden border border-border bg-surface p-5">
    <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-foreground/5 blur-2xl" />
    <div className="relative flex items-center gap-3">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center bg-foreground text-sm text-background">
        {icon}
      </span>
      <div>
        <p className="text-[10px] tracking-[3px] text-foreground-muted">{label.toUpperCase()}</p>
        <p className="font-jetbrains text-2xl font-light text-foreground">{value}</p>
      </div>
    </div>
  </div>
);

export default StatOrb;

'use client';

import { ReactNode } from 'react';

const StatOrb = ({ label, value, icon }: { label: string; value: ReactNode; icon: ReactNode }) => (
  <div className="relative overflow-hidden border border-gray-300 bg-white p-5">
    <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-black/5 blur-2xl" />
    <div className="relative flex items-center gap-3">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center bg-black text-sm text-white">
        {icon}
      </span>
      <div>
        <p className="text-[10px] tracking-[3px] text-gray-500">{label.toUpperCase()}</p>
        <p className="font-jetbrains text-2xl font-light text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

export default StatOrb;

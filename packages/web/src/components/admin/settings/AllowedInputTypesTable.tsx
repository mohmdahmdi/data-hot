'use client';

import Skeleton from '@/components/Skeleton';
import { AllowedInputTypeEntry } from '@/types/admin';

interface AllowedInputTypesTableProps {
  entries: AllowedInputTypeEntry[];
  isLoading: boolean;
}

const AllowedInputTypesTable = ({ entries, isLoading }: AllowedInputTypesTableProps) => {
  return (
    <div className="bg-white border border-neutral-200">
      <div className="flex items-center justify-between p-3 border-b border-neutral-100 bg-gray-100 h-14">
        <p className="flex text-black items-center gap-x-2">
          <span className="w-2 h-2 bg-black"></span>
          <span>ALLOWED INPUT TYPES</span>
        </p>
        <span className="text-xs text-neutral-400">read-only</span>
      </div>

      {isLoading && (
        <div className="p-4 space-y-2">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-full" />
          ))}
        </div>
      )}

      {!isLoading && (
        <div className="divide-y divide-neutral-100">
          {entries.map((entry) => (
            <div key={entry.dataType} className="flex items-center justify-between px-5 py-3">
              <span className="font-jetbrains text-sm text-neutral-900 uppercase">
                {entry.dataType}
              </span>
              <div className="flex flex-wrap justify-end gap-1">
                {entry.allowedInputTypes.map((inputType) => (
                  <span
                    key={inputType}
                    className="border border-neutral-300 px-2 py-1 text-[10px] uppercase tracking-wide text-neutral-600"
                  >
                    {inputType}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllowedInputTypesTable;

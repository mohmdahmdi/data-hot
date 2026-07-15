import Link from 'next/link';
import React from 'react';
import { FaCheckCircle, FaCodeBranch, FaArrowRight } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';

interface DatasetCardProps {
  name: string;
  description: string;
  tags: string[];
  verified?: boolean;
  downloads: number;
  size: string;
  updated: string;
  format: string;
}

const DatasetCard = () => {
  return (
    <div className="w-full border border-gray-300 bg-white p-4 text-sm  transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 font-jetbrains text-base font-light">
          <span>•</span>
          alpha_transactions_2026
        </h3>

        <span className="flex items-center gap-1 bg-black px-2 py-1 text-[11px] font-medium text-white">
          <FaCheckCircle size={10} />
          Verified
        </span>
      </div>

      <p className="mt-3 text-gray-700">
        Comprehensive financial transaction records spanning global markets.
      </p>

      <p className="text-gray-500">
        Includes normalized ledger entries, clearing data, and risk...
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {['Finance', 'Transactions', 'PII', 'SOC2'].map((tag) => (
          <span
            key={tag}
            className="border border-gray-300 px-2 py-1 text-[11px] font-jetbrains! text-gray-500"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
        <div className="flex items-center gap-1 border border-gray-300 px-2 py-1">
          <FiDownload size={12} />
        </div>

        <span>Updated 2026-01-12</span>
      </div>

      <div className="mt-6 flex items-center justify-between border-t pt-3">
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <FaCodeBranch size={11} />
            124
          </span>

          <span>4.2 GB</span>
        </div>

        <div className="flex items-center gap-2">
          <button className="border border-gray-300 px-3 py-1 text-xs hover:bg-gray-100">
            CSV
          </button>

          <Link className="border border-gray-300 p-2 hover:bg-gray-100" href='/datasets/21414225'>
            <FaArrowRight size={10} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DatasetCard;

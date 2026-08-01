import Link from 'next/link';
import React from 'react';
import { FaCheckCircle, FaCodeBranch, FaArrowRight } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';
import { ApiDataset } from '@/types/datasets';
import { formatDate } from '@/utils/formatDate';

interface DatasetCardProps {
  dataset?: ApiDataset;
}

const DatasetCard = ({ dataset }: DatasetCardProps) => {
  if (!dataset) {
    return (
      <div className="w-full border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-400">
        Dataset preview will appear here.
      </div>
    );
  }

  const isVerified = dataset.status === 'published';
  const currentVersion = dataset.versions.find((v) => v.isCurrent) ?? dataset.versions[0];
  const fileSizeMb = currentVersion?.fileSize ? currentVersion.fileSize / (1024 * 1024) : null;

  return (
    <div className="w-full border border-gray-300 bg-white p-4 text-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 font-jetbrains text-base font-light">
          <span>•</span>
          {dataset.title}
        </h3>

        {isVerified && (
          <span className="flex items-center gap-1 bg-black px-2 py-1 text-[11px] font-medium text-white">
            <FaCheckCircle size={10} />
            Verified
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-2 min-h-10 leading-5 text-gray-700">
        {dataset.description || 'No description provided.'}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(dataset.tags && dataset.tags.length > 0 ? dataset.tags : [dataset.category?.name])
          .filter((t): t is string => Boolean(t))
          .slice(0, 4)
          .map((tag) => (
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
          {dataset.totalDownloads}
        </div>

        <span>Updated {formatDate(dataset.updatedAt)}</span>
      </div>

      <div className="mt-6 flex items-center justify-between border-t pt-3">
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <FaCodeBranch size={11} />
            {dataset.versions.length}
          </span>

          <span>{fileSizeMb !== null ? `${fileSizeMb.toFixed(1)} MB` : 'No data yet'}</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            className="border border-gray-300 p-2 hover:bg-gray-100"
            href={`/datasets/${dataset.id}`}
          >
            <FaArrowRight size={10} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DatasetCard;

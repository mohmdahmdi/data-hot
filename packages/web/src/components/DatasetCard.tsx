import { MyDataset } from '@/types/datasets';
import React from 'react';
import { FaCalendar, FaDatabase, FaStar, FaTag } from 'react-icons/fa';
import clsx from 'clsx';
import { ReactNode } from 'react';
import Link from 'next/link';

const DatasetCard = ({ dataset, href }: { dataset: MyDataset; href?: string }) => {
  const getStatusColor = (status: string, onlyBG: boolean = false) => {
    switch (status) {
      case 'published':
        return `bg-primary-500${onlyBG ? '' : '/20'} text-primary-400`;
      case 'draft':
        return `bg-secondary-500${onlyBG ? '' : '/20'} text-secondary-400`;
      case 'archived':
        return `bg-red-500${onlyBG ? '' : '/20'} text-red-400`;
      case 'under_review':
        return `bg-yellow-500${onlyBG ? '' : '/20'} text-yellow-400`;
      default:
        return `bg-neutral-500${onlyBG ? '' : '/20'} text-neutral-400`;
    }
  };
  return (
    <Link href={href ?? '#'}>
      <div className="border border-neutral-600 rounded-lg p-4 hover:shadow-md transition-all duration-200 bg-neutral-800 hover:border-primary-500/50 hover:cursor-pointer">
        <div className="flex justify-between">
          <div>
            <div className="flex items-center gap-x-2">
              <span
                className={clsx(getStatusColor(dataset.status, true), 'w-2 h-2 rounded-full pt-1')}
              ></span>
              <p className="text-neutral-">{dataset.title}</p>
            </div>
            <div className=" flex gap-x-2 text-neutral-400 items-center">
              <FaStar />
              {dataset.averageRating && (
                <p className="text-sm">{Math.round(Number(dataset.averageRating) * 10) / 10}</p>
              )}
            </div>
          </div>
          <div
            className={clsx(getStatusColor(dataset.status), 'h-fit px-2 py-1 rounded-2xl text-xs')}
          >
            {dataset.status}
          </div>
        </div>
        <div className="my-3 text-sm text-neutral-200">{dataset.description}</div>
        {dataset.columns && dataset.columns.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-x-2 mb-2 text-neutral-300">
              <FaDatabase className="w-3.5 text-neutral-300 h-3.5" />
              <p className="text-xs">Columns ({dataset.columns.length})</p>
            </div>

            <div className="flex flex-nowrap overflow-x-scroll gap-2 max-lg:scrollbar-none scrollbar-thin scrollbar-thumb-neutral-900 bg-neutral-900 rounded-lg cursor-grab focus:cursor-grabbing">
              {dataset.columns.slice(0, 5).map((column, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-x-1.5 px-2 py-1  rounded-md text-xs"
                >
                  <span className="text-neutral-300">{column.name}</span>
                  <span className="text-neutral-500">:</span>
                  <span className="text-primary-400 text-[10px]">{column.data_type}</span>
                </div>
              ))}
              {dataset.columns.length > 5 && (
                <div className="px-2 py-1 bg-neutral-700/50 rounded-md text-xs text-neutral-400">
                  +{dataset.columns.length - 5} more
                </div>
              )}
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 pt-3 border-t border-neutral-700/50 text-xs text-neutral-300">
          {
            <div className="flex items-center gap-x-1">
              <FaTag className="w-3 h-3" />
              <span>Medical</span>
            </div>
          }

          {dataset.createdAt && (
            <div className="flex items-center gap-x-1">
              <FaCalendar className="w-3 h-3" />
              <span>
                {new Date(dataset.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default DatasetCard;

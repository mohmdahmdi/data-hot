import Link from 'next/link';
import { FaArrowRight, FaDatabase, FaStar } from 'react-icons/fa';
import { MyDataset } from '@/types/datasets';
import { StatusBadge, mapDatasetStatus } from '@/components/contributionTable/statusBadge';
import { formatDate } from '@/utils/formatDate';

const DatasetCard = ({ dataset, href }: { dataset: MyDataset; href?: string }) => {
  const rating = Number(dataset.averageRating);

  return (
    <Link
      href={href ?? '#'}
      className="group flex w-full flex-col border border-border bg-surface p-4 text-sm transition hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 font-jetbrains text-base font-light">
          <FaDatabase className="text-foreground-muted" />
          {dataset.title}
        </h3>
        <StatusBadge status={mapDatasetStatus(dataset.status)} />
      </div>

      <p className="mt-3 line-clamp-2 min-h-10 leading-5 text-foreground">
        {dataset.description || 'No description provided.'}
      </p>

      {dataset.category && dataset.category.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {dataset.category.slice(0, 4).map((c) => (
            <span
              key={c.id}
              className="border border-border px-2 py-1 text-[11px] font-jetbrains! text-foreground-muted"
            >
              #{c.name}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center gap-2 text-xs text-foreground-muted">
        <div className="flex items-center gap-1 border border-border px-2 py-1">
          <FaStar size={12} className={rating > 0 ? 'text-foreground' : 'text-foreground-muted'} />
          {rating > 0 ? rating.toFixed(1) : 'No ratings'}
        </div>

        <span>Updated {formatDate(dataset.updatedAt)}</span>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-3">
        <div className="flex items-center gap-4 text-xs text-foreground-muted">
          <span>{dataset.columns.length} columns</span>
          <span>{dataset.license ?? 'No license'}</span>
        </div>

        <span className="flex items-center gap-2 border border-border p-2 text-foreground-muted group-hover:bg-surface-secondary">
          <FaArrowRight size={10} />
        </span>
      </div>
    </Link>
  );
};

export default DatasetCard;

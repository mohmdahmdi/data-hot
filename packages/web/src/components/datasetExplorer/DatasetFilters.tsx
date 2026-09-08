import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useRootCategories } from '@/hooks/useRootCategories';
import { DatasetFilters as DatasetFiltersType } from '@/types/datasets';

const SIZE_OPTIONS: { label: string; value: DatasetFiltersType['size'] }[] = [
  { label: 'All', value: undefined },
  { label: 'S', value: 'sm' },
  { label: 'M', value: 'md' },
  { label: 'L', value: 'lg' },
];

const SORT_OPTIONS: { label: string; value: DatasetFiltersType['sortBy'] }[] = [
  { label: 'Newest', value: 'mostRecent' },
  { label: 'Oldest', value: 'oldest' },
  { label: 'Most popular', value: 'mostPopular' },
  { label: 'Top rated', value: 'topRated' },
  { label: 'Most downloaded', value: 'mostDownloaded' },
  { label: 'Most viewed', value: 'mostViewed' },
  { label: 'Name A–Z', value: 'nameAsc' },
  { label: 'Name Z–A', value: 'nameDesc' },
];

interface DatasetFiltersProps {
  filters: DatasetFiltersType;
  onFiltersChange: (filters: DatasetFiltersType) => void;
  resultsCount?: number;
}

const DatasetFilters = ({ filters, onFiltersChange, resultsCount }: DatasetFiltersProps) => {
  const { RootCategories } = useRootCategories();
  const [searchInput, setSearchInput] = useState(filters.searchValue ?? '');
  const [syncedSearchValue, setSyncedSearchValue] = useState(filters.searchValue);

  if (filters.searchValue !== syncedSearchValue) {
    setSyncedSearchValue(filters.searchValue);
    setSearchInput(filters.searchValue ?? '');
  }

  const commitSearch = () => {
    onFiltersChange({ ...filters, searchValue: searchInput.trim() || undefined });
  };

  const toggleCategory = (categoryId: number) => {
    onFiltersChange({
      ...filters,
      categoryId: filters.categoryId === categoryId ? undefined : categoryId,
    });
  };

  const setSize = (size: DatasetFiltersType['size']) => {
    onFiltersChange({ ...filters, size });
  };

  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.searchValue) {
    chips.push({
      key: 'search',
      label: `"${filters.searchValue}"`,
      onRemove: () => {
        setSearchInput('');
        onFiltersChange({ ...filters, searchValue: undefined });
      },
    });
  }

  if (filters.categoryId !== undefined) {
    const category = RootCategories?.find((c) => c.id === filters.categoryId);
    chips.push({
      key: 'category',
      label: category?.name ?? 'Category',
      onRemove: () => onFiltersChange({ ...filters, categoryId: undefined }),
    });
  }

  if (filters.size) {
    chips.push({
      key: 'size',
      label: `Size: ${filters.size.toUpperCase()}`,
      onRemove: () => onFiltersChange({ ...filters, size: undefined }),
    });
  }

  const clearAll = () => {
    setSearchInput('');
    onFiltersChange({});
  };

  return (
    <div className="w-full border-border border bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-1 overflow-hidden border-border border">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && commitSearch()}
            placeholder="Search by name, tag, domain, contributor..."
            className="flex-1 px-4 py-3 text-sm outline-none"
          />

          <button
            onClick={commitSearch}
            className="flex items-center gap-2 bg-foreground px-6 text-sm font-medium text-background transition hover:opacity-80"
          >
            <FaSearch size={14} />
            Search
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
        <span className="font-semibold uppercase tracking-wide text-foreground-muted">Filters:</span>

        {RootCategories && RootCategories.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-foreground-muted">Category</span>

            <div className="flex flex-wrap overflow-hidden border-border border">
              {RootCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => toggleCategory(category.id)}
                  className={`border-border border-r px-3 py-1.5 text-xs transition last:border-r-0 ${
                    filters.categoryId === category.id
                      ? 'bg-foreground text-background'
                      : 'bg-surface hover:bg-surface-secondary'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="text-foreground-muted">Size</span>

          <div className="flex overflow-hidden border-border border">
            {SIZE_OPTIONS.map((option) => (
              <button
                key={option.label}
                onClick={() => setSize(option.value)}
                className={`border-border border-r px-3 py-1.5 text-xs transition last:border-r-0 ${
                  filters.size === option.value
                    ? 'bg-foreground text-background'
                    : 'bg-surface hover:bg-surface-secondary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-border border-t pt-4 text-sm text-foreground-muted md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {resultsCount !== undefined && (
            <span>
              Showing <strong>{resultsCount}</strong> results
              {chips.length > 0 ? ' for' : ''}
            </span>
          )}

          {chips.map((chip) => (
            <button
              key={chip.key}
              onClick={chip.onRemove}
              className="border-border border bg-surface-secondary px-2 py-1 text-xs hover:bg-border"
            >
              {chip.label} ✕
            </button>
          ))}

          {chips.length > 0 && (
            <button onClick={clearAll} className="text-foreground underline hover:no-underline">
              Clear all
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span>Sort by:</span>

          <select
            value={filters.sortBy ?? ''}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                sortBy: (e.target.value || undefined) as DatasetFiltersType['sortBy'],
              })
            }
            className="border-border border px-2 py-1 text-sm outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default DatasetFilters;

'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search } from '@/components/Search';
import { SingleSelect } from '@/components/SingleSelect';
import { useTransition } from 'react';
import Button from './Button';
import { FaPlus } from 'react-icons/fa';

interface Props {
  search: string;
  type: string;
  sort: string;
}

export default function DatasetFilters({ search, type, sort }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isPending, startTransition] = useTransition();

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  return (
    <div className="grid grid-cols-7 items-end gap-x-2">
      <Search
        value={search}
        setValue={(val) => updateParam('search', val)}
        placeholder="Search datasets..."
        className="col-span-4"
      />

      <SingleSelect
        label="Type"
        value={type}
        onChange={(val) => updateParam('type', val)}
        placeholder="Select type"
        options={[
          { value: 'image', label: 'Image' },
          { value: 'text', label: 'Text me how to this perfectly' },
        ]}
      />

      <SingleSelect
        label="Sort"
        value={sort}
        onChange={(val) => updateParam('sort', val)}
        placeholder="Sort by"
        options={[
          { value: 'newest', label: 'Newest' },
          { value: 'oldest', label: 'Oldest' },
        ]}
      />
      <Button
        onClick={() => {router.push('dataset/new-dataset')}}
        disabled={false}
        style="primary"
        icon={<FaPlus />}
        className="w-fit shrink-0 h-fit"
      >
        New dataset
      </Button>
    </div>
  );
}

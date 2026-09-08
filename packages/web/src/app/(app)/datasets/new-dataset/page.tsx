'use client';

import React, { useEffect, useState } from 'react';
import { PageTitle } from '@/components/PageTitle';
import Button from '@/components/Button';
import { Panel } from '@/components/decorative/decorative';
import { SchemaTable } from '@/components/SchemaTable';
import { useLicenses } from '@/hooks/useLicenses';
import { useRootCategories } from '@/hooks/useRootCategories';
import { useVisibilities } from '@/hooks/useVisibilities';
import { useUsernames } from '@/hooks/useUsernames';
import { useStatus } from '@/hooks/useStatus';
import { useCreateDataset } from '@/hooks/useCreateDataset';
import { Schema } from '@/types/datasets';
import { errorMessage } from '@/utils/toasts';
import { FaTimes } from 'react-icons/fa';

type InformationState = {
  title: string;
  description?: string | null;
  status?: string | null;
  category?: number | null;
};

type SecurityState = {
  visibility?: string | null;
  license?: string | null;
  accessibleUsers?: string[] | null;
};

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-1 text-[10px] tracking-widest text-foreground-muted">{children}</p>
);

const fieldClass =
  'w-full border border-border px-3 py-2 text-sm placeholder:text-foreground-muted focus:outline-none focus:border-foreground';

function AccessibleUsersField({
  selected,
  onChange,
  searchInput,
  onSearchInputChange,
  options,
  isLoading,
  maxSelections = 5,
}: {
  selected: string[];
  onChange: (ids: string[]) => void;
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  options: { id: string; username: string }[];
  isLoading: boolean;
  maxSelections?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [usernameCache, setUsernameCache] = useState<Record<string, string>>({});

  const addUser = (id: string, username: string) => {
    if (selected.includes(id) || selected.length >= maxSelections) return;
    setUsernameCache((prev) => ({ ...prev, [id]: username }));
    onChange([...selected, id]);
    onSearchInputChange('');
    setIsOpen(false);
  };

  const removeUser = (id: string) => {
    onChange(selected.filter((x) => x !== id));
  };

  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {selected.map((id) => (
          <span
            key={id}
            className="flex items-center gap-1.5 border border-border px-2 py-1 text-xs text-foreground"
          >
            {usernameCache[id] ?? id}
            <button type="button" onClick={() => removeUser(id)} aria-label="Remove user">
              <FaTimes className="text-[9px] text-foreground-muted hover:text-foreground" />
            </button>
          </span>
        ))}
        {selected.length === 0 && (
          <span className="text-xs text-foreground-muted">
            No users added — this dataset stays private to you.
          </span>
        )}
      </div>

      {selected.length < maxSelections && (
        <div className="relative">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => {
              onSearchInputChange(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onBlur={() => setTimeout(() => setIsOpen(false), 150)}
            placeholder="Search username to grant access..."
            className={fieldClass}
          />
          {isOpen && searchInput && (
            <div className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto border border-border bg-surface shadow-sm">
              {isLoading ? (
                <p className="px-3 py-2 text-xs text-foreground-muted">Searching...</p>
              ) : options.length === 0 ? (
                <p className="px-3 py-2 text-xs text-foreground-muted">No matching users</p>
              ) : (
                options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => addUser(opt.id, opt.username)}
                    className="flex w-full items-center px-3 py-2 text-left text-sm hover:bg-surface-secondary"
                  >
                    {opt.username}
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
      <p className="mt-1 text-[10px] text-foreground-muted">
        {selected.length}/{maxSelections} selected
      </p>
    </div>
  );
}

const Page = () => {
  const [information, setInformation] = useState<InformationState>({ title: '' });
  const [security, setSecurity] = useState<SecurityState>({});
  const [acUsersSearch, setAcUsersSearch] = useState<string>();
  const [searchInput, setSearchInput] = useState<string>('');
  const [schema, setSchema] = useState<Schema[]>([]);

  const { Licenses } = useLicenses();
  const { RootCategories } = useRootCategories();
  const { Visibilities } = useVisibilities();
  const { Status } = useStatus();
  const {
    mutate: mutateCreateDataset,
    isPending: isPendingDataset,
    error: errorDataset,
  } = useCreateDataset((error) => {
    errorMessage(error.message);
  });

  const { Usernames, isLoadingUsernames } = useUsernames({ search: acUsersSearch });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAcUsersSearch(searchInput || undefined);
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchInput]);

  const handleCreateDataset = () => {
    const body = {
      title: information.title,
      description: information.description,
      license: security.license,
      status: Status?.find((predicate) => predicate.code === information.status)?.status,
      visibility: Visibilities?.find((predicate) => predicate.code === security.visibility)
        ?.visibility,
      categoryId: information.category ?? undefined,
      columns: schema.map((col) => ({
        name: col.columnName,
        description: col.description,
        nullable: col.nullable,
        data_type: col.dataType,
      })),
      accessibleUserIds: security.accessibleUsers,
    };

    mutateCreateDataset(body);
  };

  const usernameOptions = (Usernames ?? []).filter(
    (u) => !security.accessibleUsers?.includes(u.id),
  );

  return (
    <section className="page-container">
      <PageTitle
        title="Create new dataset"
        subtitle="Define the structure, visibility, and license — you can upload the actual data file afterwards from the dataset page."
      />

      {errorDataset && (
        <div className="mb-4 border border-red-200 bg-red-50 px-3 py-2 dark:border-red-900 dark:bg-red-950">
          <p className="text-sm text-red-600 dark:text-red-400">{errorDataset.message}</p>
        </div>
      )}

      <div className="flex flex-col gap-y-4">
        <Panel title="GENERAL INFORMATION">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <FieldLabel>Title</FieldLabel>
              <input
                type="text"
                value={information.title}
                onChange={(e) => setInformation((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="short and memorable name"
                className={fieldClass}
              />
            </div>

            <div className="sm:col-span-2">
              <FieldLabel>Description</FieldLabel>
              <textarea
                value={information.description ?? ''}
                onChange={(e) =>
                  setInformation((prev) => ({ ...prev, description: e.target.value }))
                }
                rows={4}
                maxLength={1000}
                placeholder="Describe your dataset..."
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div>
              <FieldLabel>Category</FieldLabel>
              <select
                value={information.category ?? ''}
                onChange={(e) =>
                  setInformation((prev) => ({
                    ...prev,
                    category: e.target.value ? Number(e.target.value) : null,
                  }))
                }
                className={fieldClass}
              >
                <option value="">Select category</option>
                {RootCategories?.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <FieldLabel>Status</FieldLabel>
              <select
                value={information.status ?? ''}
                onChange={(e) =>
                  setInformation((prev) => ({ ...prev, status: e.target.value || null }))
                }
                className={fieldClass}
              >
                <option value="">Select status</option>
                {Status?.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Panel>

        <Panel title="SCHEMA">
          <SchemaTable schemaState={schema} setSchemaState={setSchema} readOnly={false} />
        </Panel>

        <Panel title="SECURITY">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel>Visibility</FieldLabel>
              <div className="flex border border-border">
                {Visibilities?.map((vis, i) => (
                  <button
                    key={vis.code}
                    type="button"
                    onClick={() => setSecurity((prev) => ({ ...prev, visibility: vis.code }))}
                    className={`flex-1 border-border py-2 text-sm capitalize transition-colors ${
                      i > 0 ? 'border-l' : ''
                    } ${
                      security.visibility === vis.code
                        ? 'bg-foreground text-background'
                        : 'text-foreground-muted hover:bg-surface-secondary'
                    }`}
                  >
                    {vis.visibility}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <FieldLabel>License</FieldLabel>
              <select
                value={security.license ?? ''}
                onChange={(e) =>
                  setSecurity((prev) => ({ ...prev, license: e.target.value || null }))
                }
                className={fieldClass}
              >
                <option value="">Select license</option>
                {Licenses?.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <FieldLabel>Accessible users</FieldLabel>
              <AccessibleUsersField
                selected={security.accessibleUsers ?? []}
                onChange={(ids) => setSecurity((prev) => ({ ...prev, accessibleUsers: ids }))}
                searchInput={searchInput}
                onSearchInputChange={setSearchInput}
                options={usernameOptions}
                isLoading={isLoadingUsernames}
              />
            </div>
          </div>
        </Panel>
      </div>

      <div className="mb-10 mt-6 flex justify-end">
        <Button
          style="primary"
          onClick={handleCreateDataset}
          disabled={isPendingDataset || !information.title.trim()}
        >
          {!isPendingDataset ? 'Create dataset' : 'Creating...'}
        </Button>
      </div>
    </section>
  );
};

export default Page;

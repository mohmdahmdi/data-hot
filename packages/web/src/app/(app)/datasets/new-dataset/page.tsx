'use client';

import React, { useEffect, useState } from 'react';
import { PageTitle } from '@/components/PageTitle';
import { MultiStepForm } from '@/components/MultiStepForm';
import TextInput from '@/components/TextInput';
import { SingleSelect } from '@/components/SingleSelect';
import TextArea from '@/components/TextArea';
import Button from '@/components/Button';
import { SchemaTable } from '@/components/SchemaTable';
import { MultiSelect } from '@/components/MultiSelect';
import { useLicenses } from '@/hooks/useLicenses';
import { FaLock, FaUnlock, FaUser } from 'react-icons/fa';
import { useRootCategories } from '@/hooks/useRootCategories';
import { useVisibilities } from '@/hooks/useVisibilities';
import { useUsernames } from '@/hooks/useUsernames';
import { useStatus } from '@/hooks/useStatus';
import { Schema } from '@/types/datasets';
import { useCreateDataset } from '@/hooks/useCreateDataset';
import clsx from 'clsx';
import { errorMessage } from '@/utils/toasts';

type InformationState = {
  title: string;
  description?: string | null;
  status?: string | null;
  category?: number[] | null;
};

type SecurityState = {
  visibility?: string | null;
  license?: string | null;
  accessibleUsers?: string[] | null;
};

const Page = () => {
  const [information, setInformation] = useState<InformationState>({ title: '' });
  const [security, setSetcurity] = useState<SecurityState>({});
  const [acUsersSearch, setAcUsersSearch] = useState<string>();
  const [searchInput, setSearchInput] = useState<string>();
  const [schema, setSchema] = useState<Schema[]>([]);
  // const [errors, setErrors] = useState();

  //region Queries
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

  //region Hooks
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAcUsersSearch(searchInput);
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
      categoryId: information.category?.[0],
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

  //region Variables
  const licenseOptions = Licenses?.map((l) => ({
    value: l.code,
    label: l.name,
    icon: l.isOpen ? <FaUnlock /> : <FaLock />,
  }));

  const rootCategoriesOptions = RootCategories?.map((cat) => ({ value: cat.id, label: cat.name }));

  const usernameOptions = Usernames?.map((us) => ({
    value: us.id,
    label: us.username,
    icon: <FaUser />,
  }));

  const visibilityOptions = Visibilities?.map((vis) => ({
    value: vis.code,
    label: vis.visibility,
  }));
  const statusOptions = Status?.map((st) => ({ value: st.code, label: st.status }));

  const GeneralInfo = (
    <div className="grid grid-cols-2 gap-x-4">
      <TextInput
        label="Title"
        onChange={(e) => setInformation((prev) => ({ ...prev, title: e.target.value }))}
        value={information.title}
        placeholder="short and memorable name"
      />
      <TextArea
        label="Description"
        value={information.description}
        onChange={(e) => setInformation((prev) => ({ ...prev, description: e.target.value }))}
        rows={5}
        maxLength={1000}
        placeholder="Describe your dataset..."
        className="col-span-2 mt-4"
      />

      <MultiSelect<number>
        label="Category"
        value={information.category || undefined}
        search={true}
        onChange={(val) => setInformation((prev) => ({ ...prev, category: val }))}
        placeholder="Select category"
        options={rootCategoriesOptions || []}
      />
      <SingleSelect
        label="Status"
        value={information.status || undefined}
        onChange={(val) => setInformation((prev) => ({ ...prev, status: val }))}
        placeholder="Select status"
        options={statusOptions || []}
      />
    </div>
  );

  const Security = (
    <div className="grid grid-cols-2 gap-x-4">
      <SingleSelect
        label="Visibility"
        value={security.visibility || undefined}
        onChange={(val) => setSetcurity((prev) => ({ ...prev, visibility: val }))}
        placeholder="Select type"
        options={visibilityOptions || []}
      />
      <SingleSelect
        label="License"
        value={security.license || undefined}
        onChange={(val) => setSetcurity((prev) => ({ ...prev, license: val }))}
        placeholder="Select type"
        options={licenseOptions || []}
      />
      <MultiSelect
        label="Accessible users"
        className="mt-4"
        value={security.accessibleUsers || undefined}
        onChange={(val) => setSetcurity((prev) => ({ ...prev, accessibleUsers: val }))}
        placeholder="Select accessible users"
        options={usernameOptions || []}
        search={true}
        externalSearch
        searchValue={searchInput}
        onSearchChange={(val) => {
          setSearchInput(val);
        }}
        maxSelections={5}
        isLoading={isLoadingUsernames}
      />
    </div>
  );

  const SchemaStep = (
    <div className="space-y-4">
      <div className="bg-neutral-800 rounded-lg p-4 overflow-visible h-105 flex flex-col">
        <h3 className="text-white text-sm font-medium mb-3">Column Definitions</h3>
        <p className="text-neutral-200 text-xs mb-4">
          Define the structure of your dataset. Each column represents a field in your data.
        </p>
        <div className="flex-1 overflow-auto">
          <SchemaTable schemaState={schema} setSchemaState={setSchema} readOnly={false} />
        </div>
      </div>
    </div>
  );

  return (
    <section className="page-container">
      <PageTitle
        title="Create new dataset"
        subtitle="Define the structure, visibility, and license — you can upload the actual data file afterwards from the dataset page."
      />
      {errorDataset && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">{errorDataset.message}</p>
        </div>
      )}
      <MultiStepForm
        steps={[
          {
            title: 'General informations',
            description: 'string',
            content: GeneralInfo,
            status: 'pending',
          },
          {
            title: 'Schema',
            description: 'Dataset schema definition',
            content: SchemaStep,
            status: 'pending',
          },
          {
            title: 'Security',
            description: 'Set up your dataset security',
            content: Security,
            status: 'pending',
          },
        ]}
        showIcons={true}
      />
      <div className="flex justify-end">
        <Button
          style="primary"
          className={clsx('mt-2 mb-10 w-32!', isPendingDataset && 'bg-primary-400/50!')}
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

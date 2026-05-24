'use client';

import React, { useState } from 'react';
import { PageTitle } from '@/components/PageTitle';
import { MultiStepForm } from '@/components/MultiStepForm';
import TextInput from '@/components/TextInput';
import { SingleSelect } from '../../../components/SingleSelect';
import TextArea from '@/components/TextArea';
import Button from '@/components/Button';
import { SchemaTable } from '@/components/SchemaTable';
import { MultiSelect } from '@/components/MultiSelect';

const Page = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const GeneralInfo = (
    <div className="grid grid-cols-2 gap-x-4">
      <TextInput
        label="Title"
        onChange={() => {}}
        value={'asdasd'}
        placeholder="short and memorable name"
      />
      <TextArea
        label="Description"
        value={''}
        onChange={(e) => console.log(e)}
        rows={5}
        maxLength={1000}
        placeholder="Describe your dataset..."
        className="col-span-2 mt-4"
      />

      <SingleSelect
        label="Type"
        value={''}
        onChange={() => {}}
        placeholder="Select type"
        options={[
          { value: 'image', label: 'Image' },
          { value: 'text', label: 'Text me how to this perfectly' },
        ]}
      />
      <SingleSelect
        label="Type"
        value={''}
        onChange={() => {}}
        placeholder="Select type"
        options={[
          { value: 'image', label: 'Image' },
          { value: 'text', label: 'Text me how to this perfectly' },
        ]}
      />
    </div>
  );

  const Security = (
    <div className="grid grid-cols-2 gap-x-4">
      <SingleSelect
        label="Type"
        value={''}
        onChange={() => {}}
        placeholder="Select type"
        options={[
          { value: 'image', label: 'Image' },
          { value: 'text', label: 'Text me how to this perfectly' },
        ]}
      />
      <MultiSelect
        label="Categories"
        value={selectedCategories}
        onChange={setSelectedCategories}
        placeholder="Select categories..."
        options={[
          { value: 'economy', label: 'Economy' },
          { value: 'health', label: 'Health' },
          { value: 'traffic', label: 'Traffic' },
          { value: 'weather', label: 'Weather' },
          { value: 'sports', label: 'Sports' },
          { value: 'technology', label: 'Technology' },
        ]}
        search={true}
        maxSelections={5}
      />
    </div>
  );

  const Schema = (
    <div className="space-y-4">
      <div className="bg-neutral-800 rounded-lg p-4">
        <h3 className="text-white text-sm font-medium mb-3">Column Definitions</h3>
        <p className="text-neutral-200 text-xs mb-4">
          Define the structure of your dataset. Each column represents a field in your data.
        </p>
        <SchemaTable readOnly={false} />
      </div>
    </div>
  );

  return (
    <section className="w-5xl">
      <PageTitle title="Create new dataset" subtitle="and lot of cool stuff" />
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
            content: Schema,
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
      <Button style="primary" className="mt-2 mb-10" onClick={() => {}}>
        Create dataset
      </Button>
    </section>
  );
};

export default Page;

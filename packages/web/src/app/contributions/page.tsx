'use client';

import { useState } from 'react';
import { FaSave, FaUpload } from 'react-icons/fa';
import Button from '@/components/Button';
import { PageTitle } from '@/components/PageTitle';

import DatasetInfo from '@/components/contribution/DatasetInfo';
import Classification from '@/components/contribution/Classification';
import TagsInput from '@/components/contribution/TagsInput';
import FileUploader from '@/components/contribution/FileUploader';
import ReadmeEditor from '@/components/contribution/ReadmeEditor';
import PreviewSidebar from '@/components/contribution/PreviewSidebar';

const industries = ['Finance', 'Healthcare', 'Retail', 'Technology', 'Education'];

const Page = () => {
  const [dataset, setDataset] = useState({
    name: '',
    slug: '',
    shortDescription: '',
    description: '',
    industry: '',
    category: 'Tabular',
    visibility: 'Public',
    license: 'MIT',
    version: '1.0.0',
    tags: [] as string[],
    readme: '',
    files: [] as File[],
  });

  const update = (field: string, value: any) => {
    setDataset((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <main className="page-container space-y-6">
      <header className="flex items-center justify-between">
        <PageTitle
          title="Contribute Dataset"
          subtitle="Publish a new dataset to the public registry."
        />

        <div className="flex gap-2">
          <Button style="neutral-outlined" onClick={() => {}}>
            <FaSave />
            Save Draft
          </Button>

          <Button onClick={() => {}}>
            <FaUpload />
            Publish
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-6">
          <DatasetInfo values={dataset} onChange={update} />

          <Classification values={dataset} industries={industries} onChange={update} />

          <TagsInput tags={dataset.tags} onChange={(tags) => update('tags', tags)} />

          <FileUploader files={dataset.files} onChange={(files) => update('files', files)} />

          <ReadmeEditor value={dataset.readme} onChange={(text) => update('readme', text)} />
        </div>

        <div className="col-span-4">
          <PreviewSidebar dataset={dataset} />
        </div>
      </div>
    </main>
  );
};

export default Page;

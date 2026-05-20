import Button from '@/components/Button';
import React from 'react';
import { FaPlus } from 'react-icons/fa';
import { SingleSelect } from '../../components/SingleSelect';
import { PageTitle } from '../../components/PageTitle';
import { VerticalSteps } from '@/components/MultiStepForm';
import { Search } from '@/components/Search';
import services from '@/services';
import DatasetCard from '@/components/DatasetCard';

const Page = async () => {
  // const [select, setSelect] = useState<string>();
  // const [search, setSearch] = useState<string>();
  const datasets = await services.getDatasets();

  return (
    <section className="w-5xl">
      {/* <Link href={'dataset/new-dataset'} disabled={false} background>دیتاست جدید</Link> */}
      <PageTitle title="Datasets" subtitle="create and manage your datasets!" />
      <div className="grid grid-cols-7 items-end gap-x-2">
        {/* <Search
          value={''}
          setValue={() => {}}
          placeholder="Search for datasets..."
          debounceMs={0}
          className="col-span-4"
        />
        <SingleSelect
          label="Filter:"
          onChange={(val) => {}}
          value={''}
          placeholder="filter"
          options={[{ value: 'option1', label: 'choose how to be a hero, now' }]}
          className=""
        />
        <SingleSelect
          label="DS type:"
          onChange={(val) => {}}
          value={''}
          placeholder="Select..."
          options={[
            { value: 'option1', label: 'choose how to be a hero, now' },
            { value: 'option2', label: 'choose how to be a hero, now' },
            { value: 'option3', label: 'choose how to be a hero, now for you' },
          ]}
          className=""
        /> */}
        <Button
          onClick={() => {}}
          disabled={false}
          style="primary"
          icon={<FaPlus />}
          className="w-fit shrink-0 h-fit"
        >
          New dataset
        </Button>
      </div>
      <article className='grid grid-cols-2 gap-4 mt-4'>
        {datasets.data.map((ds, idx) => (
          <DatasetCard key={`ds-idx-${idx}`} dataset={ds} />
        ))}
      </article>
    </section>
  );
};

export default Page;

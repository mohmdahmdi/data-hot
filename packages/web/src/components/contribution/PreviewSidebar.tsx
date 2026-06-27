'use client';

import DatasetCard from '@/components/datasetExplorer/DatasetCard';
import { FaCheckCircle, FaCircle, FaDatabase, FaFileAlt, FaTags } from 'react-icons/fa';

interface Props {
  dataset: any;
}

const checklist = (dataset: any) => [
  {
    label: 'Dataset name',
    done: dataset.name.length > 0,
  },
  {
    label: 'Short description',
    done: dataset.shortDescription.length > 0,
  },
  {
    label: 'Full description',
    done: dataset.description.length > 20,
  },
  {
    label: 'Industry',
    done: dataset.industry.length > 0,
  },
  {
    label: 'At least one tag',
    done: dataset.tags.length > 0,
  },
  {
    label: 'Dataset files',
    done: dataset.files.length > 0,
  },
  {
    label: 'README',
    done: dataset.readme.length > 30,
  },
];

const PreviewSidebar = ({ dataset }: Props) => {
  const completed = checklist(dataset).filter((i) => i.done).length;

  const totalSize = dataset.files.reduce((acc: number, file: File) => acc + file.size, 0);

  return (
    <div className="sticky top-6 space-y-6">
      <section className="rounded-lg border border-gray-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold">Live Preview</h2>

        <DatasetCard />
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold">Metadata</h2>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <FaFileAlt />
              Files
            </span>

            <strong>{dataset.files.length}</strong>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <FaDatabase />
              Size
            </span>

            <strong>{(totalSize / 1024 / 1024).toFixed(2)} MB</strong>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <FaTags />
              Tags
            </span>

            <strong>{dataset.tags.length}</strong>
          </div>

          <div className="flex justify-between">
            <span>Visibility</span>

            <strong>{dataset.visibility}</strong>
          </div>

          <div className="flex justify-between">
            <span>License</span>

            <strong>{dataset.license}</strong>
          </div>

          <div className="flex justify-between">
            <span>Version</span>

            <strong>{dataset.version}</strong>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Publishing Checklist</h2>

          <span className="rounded bg-gray-100 px-2 py-1 text-xs">
            {completed}/{checklist(dataset).length}
          </span>
        </div>

        <div className="space-y-3">
          {checklist(dataset).map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-sm">
              {item.done ? (
                <FaCheckCircle className="text-green-600" />
              ) : (
                <FaCircle className="text-gray-300" size={10} />
              )}

              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-gray-200 bg-gray-50 p-5">
        <h3 className="mb-2 font-semibold">Publishing Tips</h3>

        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Include a descriptive README.</li>
          <li>• Add meaningful tags.</li>
          <li>• Choose the correct license.</li>
          <li>• Upload clean, documented files.</li>
          <li>• Verify metadata before publishing.</li>
        </ul>
      </section>
    </div>
  );
};

export default PreviewSidebar;

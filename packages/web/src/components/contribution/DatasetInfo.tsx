'use client';

import React from 'react';

interface Props {
  values: any;
  onChange: (field: string, value: string) => void;
}

const inputClass =
  'w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-black';

const DatasetInfo = ({ values, onChange }: Props) => {
  return (
    <section className="border border-gray-300 bg-white p-6">
      <h2 className="mb-5 text-lg font-semibold text-gray-900">Dataset Information</h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Dataset Name</label>

          <input
            className={inputClass}
            placeholder="Customer Transactions 2024"
            value={values.name}
            onChange={(e) => onChange('name', e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Slug</label>

          <input
            className={inputClass}
            placeholder="customer_transactions_2024"
            value={values.slug}
            onChange={(e) => onChange('slug', e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Short Description</label>

          <input
            className={inputClass}
            placeholder="One sentence describing the dataset."
            value={values.shortDescription}
            onChange={(e) => onChange('shortDescription', e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Full Description</label>

          <textarea
            rows={6}
            className={inputClass}
            placeholder="Explain what this dataset contains, how it was collected, and what it can be used for..."
            value={values.description}
            onChange={(e) => onChange('description', e.target.value)}
          />
        </div>
      </div>
    </section>
  );
};

export default DatasetInfo;

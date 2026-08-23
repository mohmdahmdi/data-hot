'use client';

import React from 'react';

interface Props {
  values: any;
  onChange: (field: string, value: string) => void;
}

const inputClass =
  'w-full border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none transition focus:border-foreground';

const DatasetInfo = ({ values, onChange }: Props) => {
  return (
    <section className="border border-border bg-surface p-6">
      <h2 className="mb-5 text-lg font-semibold text-foreground">Dataset Information</h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">Dataset Name</label>

          <input
            className={inputClass}
            placeholder="Customer Transactions 2024"
            value={values.name}
            onChange={(e) => onChange('name', e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">Slug</label>

          <input
            className={inputClass}
            placeholder="customer_transactions_2024"
            value={values.slug}
            onChange={(e) => onChange('slug', e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">Short Description</label>

          <input
            className={inputClass}
            placeholder="One sentence describing the dataset."
            value={values.shortDescription}
            onChange={(e) => onChange('shortDescription', e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">Full Description</label>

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

'use client';

import React from 'react';

interface Props {
  values: any;
  industries: string[];
  onChange: (field: string, value: string) => void;
}

const selectClass =
  'w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-black';

const Classification = ({ values, industries, onChange }: Props) => {
  return (
    <section className="border border-gray-300 bg-white p-6">
      <h2 className="mb-5 text-lg font-semibold text-gray-900">Classification</h2>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Industry</label>

          <select
            className={selectClass}
            value={values.industry}
            onChange={(e) => onChange('industry', e.target.value)}
          >
            <option value="">Choose industry</option>

            {industries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>

          <select
            className={selectClass}
            value={values.category}
            onChange={(e) => onChange('category', e.target.value)}
          >
            <option>Tabular</option>
            <option>Image</option>
            <option>Text</option>
            <option>Audio</option>
            <option>Video</option>
            <option>ML Features</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Visibility</label>

          <select
            className={selectClass}
            value={values.visibility}
            onChange={(e) => onChange('visibility', e.target.value)}
          >
            <option>Public</option>
            <option>Private</option>
            <option>Organization</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">License</label>

          <select
            className={selectClass}
            value={values.license}
            onChange={(e) => onChange('license', e.target.value)}
          >
            <option>MIT</option>
            <option>Apache 2.0</option>
            <option>GPL v3</option>
            <option>CC BY 4.0</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Version</label>

          <input
            className={selectClass}
            value={values.version}
            onChange={(e) => onChange('version', e.target.value)}
          />
        </div>
      </div>
    </section>
  );
};

export default Classification;

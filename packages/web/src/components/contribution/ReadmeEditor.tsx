'use client';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const ReadmeEditor = ({ value, onChange }: Props) => {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">README.md</h2>

        <span className="rounded bg-gray-100 px-2 py-1 text-xs">Markdown</span>
      </div>

      <textarea
        rows={16}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`# Dataset

## Overview

Describe the dataset...

## Columns

| Name | Type |

## Usage

Example usage...

`}
        className="w-full rounded-md border border-gray-300 p-4 font-mono text-sm outline-none focus:border-black"
      />
    </section>
  );
};

export default ReadmeEditor;

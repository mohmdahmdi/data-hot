'use client';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const ReadmeEditor = ({ value, onChange }: Props) => {
  return (
    <section className="border border-gray-300 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">README.md</h2>

        <span className="border border-gray-300 px-2 py-1 text-xs text-gray-500">Markdown</span>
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
        className="w-full border border-gray-300 p-4 font-jetbrains text-sm text-gray-900 outline-none focus:border-black"
      />
    </section>
  );
};

export default ReadmeEditor;

'use client';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const ReadmeEditor = ({ value, onChange }: Props) => {
  return (
    <section className="border border-border bg-surface p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">README.md</h2>

        <span className="border border-border px-2 py-1 text-xs text-foreground-muted">Markdown</span>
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
        className="w-full border border-border p-4 font-jetbrains text-sm text-foreground outline-none focus:border-foreground"
      />
    </section>
  );
};

export default ReadmeEditor;

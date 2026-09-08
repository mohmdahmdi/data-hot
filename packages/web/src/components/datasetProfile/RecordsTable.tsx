import React from 'react';
import { InferredColumn } from '@/types/datasets';

interface Props {
  columns: InferredColumn[];
  rows: Record<string, unknown>[];
  totalRows: number;
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return String(value);
  return String(value);
}

const RecordsTable = ({ columns, rows, totalRows }: Props) => {
  return (
    <div className="border border-border">
      <div className="flex justify-between items-center bg-surface p-2">
        <p className="text-xs text-foreground-muted">
          Showing {rows.length.toLocaleString()} of {totalRows.toLocaleString()} rows ·{' '}
          {columns.length} columns
        </p>
      </div>

      <div className="max-h-[75vh] overflow-y-auto overflow-x-auto border border-border">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 z-10 bg-foreground">
            <tr>
              <th className="text-left px-3 py-2 text-[10px] tracking-wide text-background font-medium whitespace-nowrap">
                #
              </th>
              {columns.map((c) => (
                <th
                  key={c.name}
                  className="text-left px-3 py-2 text-[10px] tracking-wide text-background/70 font-medium whitespace-nowrap"
                >
                  {c.name.toUpperCase()}
                  <span className="ml-1.5 text-background/60 normal-case">{c.type}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b bg-surface border-border hover:bg-surface-secondary">
                <td className="px-3 py-2 text-foreground-muted">{i + 1}</td>
                {columns.map((c) => (
                  <td key={c.name} className="px-3 py-2 whitespace-nowrap">
                    {formatCell(row[c.name])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecordsTable;

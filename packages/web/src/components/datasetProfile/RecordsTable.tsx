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
  if (typeof value === 'number') return value.toLocaleString();
  return String(value);
}

const RecordsTable = ({ columns, rows, totalRows }: Props) => {
  return (
    <div className="border border-gray-300">
      <div className="flex justify-between items-center bg-white p-2">
        <p className="text-xs text-gray-500">
          Showing {rows.length.toLocaleString()} of {totalRows.toLocaleString()} rows ·{' '}
          {columns.length} columns
        </p>
      </div>

      <div className="max-h-[75vh] overflow-y-auto overflow-x-auto border border-gray-200">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 z-10 bg-black">
            <tr>
              <th className="text-left px-3 py-2 text-[10px] tracking-wide text-gray-50 font-medium whitespace-nowrap">
                #
              </th>
              {columns.map((c) => (
                <th
                  key={c.name}
                  className="text-left px-3 py-2 text-[10px] tracking-wide text-gray-50 font-medium whitespace-nowrap"
                >
                  {c.name.toUpperCase()}
                  <span className="ml-1.5 text-gray-400 normal-case">{c.type}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b bg-white border-b-gray-200 hover:bg-gray-50">
                <td className="px-3 py-2 text-gray-400">{i + 1}</td>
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

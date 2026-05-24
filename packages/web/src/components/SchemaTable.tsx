// components/SchemaTable.tsx
'use client';

import React, { useState } from 'react';
import { FaTrash, FaPlus, FaGripVertical } from 'react-icons/fa';
import { MdDragIndicator } from 'react-icons/md';
import clsx from 'clsx';

interface Column {
  id: string;
  name: string;
  dataType: string;
  nullable: boolean;
  description?: string;
}

interface SchemaTableProps {
  columns?: Column[];
  onChange?: (columns: Column[]) => void;
  readOnly?: boolean;
}

const dataTypeOptions = [
  { value: 'string', label: 'string' },
  { value: 'int', label: 'int' },
  { value: 'float', label: 'float' },
  { value: 'boolean', label: 'boolean' },
  { value: 'date', label: 'date' },
  { value: 'datetime', label: 'datetime' },
  { value: 'text', label: 'text' },
  { value: 'json', label: 'json' },
];

const mockColumns: Column[] = [
  {
    id: '1',
    name: 'id',
    dataType: 'int',
    nullable: false,
    description: 'Unique identifier',
  },
  {
    id: '2',
    name: 'name',
    dataType: 'string',
    nullable: false,
    description: 'Full name of the person',
  },
  {
    id: '3',
    name: 'age',
    dataType: 'int',
    nullable: true,
    description: 'Age in years',
  },
  {
    id: '4',
    name: 'email',
    dataType: 'string',
    nullable: false,
    description: 'Email address',
  },
  {
    id: '5',
    name: 'created_at',
    dataType: 'datetime',
    nullable: false,
    description: 'Record creation timestamp',
  },
  {
    id: '6',
    name: 'is_active',
    dataType: 'boolean',
    nullable: false,
    description: 'Active status',
  },
];

export const SchemaTable = ({ columns = mockColumns, readOnly = false }: SchemaTableProps) => {
  const [localColumns, setLocalColumns] = useState<Column[]>(columns);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const getDataTypeLabel = (value: string) => {
    return dataTypeOptions.find((opt) => opt.value === value)?.label || value;
  };

  const getDataTypeColor = (dataType: string) => {
    const colors: Record<string, string> = {
      string: 'bg-blue-500/10 text-blue-400',
      int: 'bg-green-500/10 text-green-400',
      float: 'bg-green-500/10 text-green-400',
      boolean: 'bg-purple-500/10 text-purple-400',
      date: 'bg-orange-500/10 text-orange-400',
      datetime: 'bg-orange-500/10 text-orange-400',
      text: 'bg-cyan-500/10 text-cyan-400',
      json: 'bg-yellow-500/10 text-yellow-400',
    };
    return colors[dataType] || 'bg-neutral-500/10 text-neutral-400';
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-neutral-700">
            <th className="w-10 py-3 px-2 text-left"></th>
            <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">
              Column Name
            </th>
            <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">Data Type</th>
            <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">Nullable</th>
            <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">
              Description
            </th>
            {!readOnly && (
              <th className="w-12 py-3 px-2 text-left text-sm font-medium text-neutral-400">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {localColumns.map((column, index) => (
            <tr
              key={column.id}
              className={clsx(
                'border-b border-neutral-800/50 transition-colors',
                dragOverIndex === index && 'bg-neutral-700/30',
              )}
            >
              <td className="py-3 px-2 text-neutral-600 cursor-grab">
                <MdDragIndicator className="w-4 h-4" />
              </td>

              <td className="py-3 px-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-neutral-200">{column.name}</span>
                </div>
              </td>

              <td className="py-3 px-3">
                <span
                  className={clsx(
                    'inline-flex px-2 py-1 rounded-md text-xs font-medium',
                    getDataTypeColor(column.dataType),
                  )}
                >
                  {getDataTypeLabel(column.dataType)}
                </span>
              </td>

              <td className="py-3 px-3">
                <span
                  className={clsx(
                    'text-xs',
                    column.nullable ? 'text-yellow-400' : 'text-emerald-400',
                  )}
                >
                  {column.nullable ? 'Yes' : 'No'}
                </span>
              </td>

              <td className="py-3 px-3">
                <span className="text-sm text-neutral-200 line-clamp-1">
                  {column.description || '—'}
                </span>
              </td>

              {!readOnly && (
                <td className="py-3 px-2">
                  <button
                    type="button"
                    className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {!readOnly && (
        <button
          type="button"
          className="mt-4 flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-neutral-600 text-neutral-400 hover:border-primary-500 hover:text-primary-400 transition-all duration-200 w-full justify-center"
        >
          <FaPlus className="w-3.5 h-3.5" />
          <span className="text-sm">Add Column</span>
        </button>
      )}

      {localColumns.length === 0 && (
        <div className="text-center py-12 text-neutral-500">
          <p className="text-sm">No columns defined yet</p>
          <p className="text-xs mt-1">{`Click "Add Column" to define your dataset schema`}</p>
        </div>
      )}
    </div>
  );
};

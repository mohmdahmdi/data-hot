// components/SchemaTable.tsx
'use client';

import React, { useState } from 'react';
import { FaTrash, FaPlus, FaGripVertical, FaLockOpen, FaLock } from 'react-icons/fa';
import { MdDragIndicator } from 'react-icons/md';
import clsx from 'clsx';
import { DataType, Schema } from '@/types/datasets';
import { v4 as uuidv4 } from 'uuid';
import { Switch } from './Switch';
import { SchemaRow } from './SchemaRow';

interface SchemaTableProps {
  schemaState: Schema[];
  setSchemaState: React.Dispatch<React.SetStateAction<Schema[]>>;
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

export const SchemaTable = ({
  schemaState,
  setSchemaState,
  readOnly = false,
}: SchemaTableProps) => {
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

  const addColumn = () => {
    setSchemaState((prev) => [
      ...prev,
      {
        id: uuidv4(),
        columnName: '',
        dataType: DataType.STRING,
        nullable: false,
        description: '',
      },
    ]);
  };

  const removeColumn = (id: string) => {
    setSchemaState((prev) => prev.filter((c) => c.id !== id));
  };

  const updateColumn = <K extends keyof Schema>(id: string, field: K, value: Schema[K]) => {
    setSchemaState((prev) =>
      prev.map((column) =>
        column.id === id
          ? {
              ...column,
              [field]: value,
            }
          : column,
      ),
    );
  };

  return (
    <div className={'w-full overflow-x-auto overflow-y-visible h-full flex flex-col'}>
      {schemaState.length !== 0 && (
        <div className="flex-1 overflow-auto">
          <table className="w-full border-collapse ">
            <thead>
              <tr className="border-b border-neutral-700 relative">
                <th className="w-10 py-3 px-2 text-left"></th>
                <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">
                  Column Name
                </th>
                <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">
                  Data Type
                </th>
                <th className="py-3 px-3 text-left text-sm font-medium text-neutral-300">
                  Nullable
                </th>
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
              {schemaState.map((column) => (
                <SchemaRow
                  key={column.id}
                  column={column}
                  readOnly={readOnly}
                  onDelete={() => removeColumn(column.id)}
                  onUpdate={(field, value) => updateColumn(column.id, field, value)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {schemaState.length === 0 && (
        <div className="flex-1 flex flex-col justify-center items-center text-neutral-500">
          <p className="text-sm">No columns defined yet</p>
          <p className="text-xs mt-1">{`Click "Add Column" to define your dataset schema`}</p>
        </div>
      )}

      {!readOnly && (
        <button
          type="button"
          onClick={addColumn}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-neutral-600 text-neutral-400 hover:border-primary-500 hover:text-primary-400 transition-all duration-200 w-full justify-center"
        >
          <FaPlus className="w-3.5 h-3.5" />
          <span className="text-sm">Add Column</span>
        </button>
      )}
    </div>
  );
};

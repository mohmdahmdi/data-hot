// components/SchemaTable.tsx
'use client';

import React from 'react';
import { FaPlus } from 'react-icons/fa';
import { DataType, Schema } from '@/types/datasets';
import { v4 as uuidv4 } from 'uuid';
import { SchemaRow } from './SchemaRow';

interface SchemaTableProps {
  schemaState: Schema[];
  setSchemaState: React.Dispatch<React.SetStateAction<Schema[]>>;
  readOnly?: boolean;
}

export const SchemaTable = ({
  schemaState,
  setSchemaState,
  readOnly = false,
}: SchemaTableProps) => {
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
        <div className="flex-1 overflow-auto border border-border">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface-secondary">
                <th className="w-10 py-2.5 px-2 text-left"></th>
                <th className="py-2.5 px-3 text-left text-[10px] tracking-widest text-foreground-muted">
                  COLUMN NAME
                </th>
                <th className="py-2.5 px-3 text-left text-[10px] tracking-widest text-foreground-muted">
                  DATA TYPE
                </th>
                <th className="py-2.5 px-3 text-left text-[10px] tracking-widest text-foreground-muted">
                  NULLABLE
                </th>
                <th className="py-2.5 px-3 text-left text-[10px] tracking-widest text-foreground-muted">
                  DESCRIPTION
                </th>
                {!readOnly && (
                  <th className="w-12 py-2.5 px-2 text-left text-[10px] tracking-widest text-foreground-muted">
                    ACTIONS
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
        <div className="flex-1 flex flex-col justify-center items-center border border-dashed border-border py-10 text-foreground-muted">
          <p className="text-sm">No columns defined yet</p>
          <p className="text-xs mt-1">{`Click "Add Column" to define your dataset schema`}</p>
        </div>
      )}

      {!readOnly && (
        <button
          type="button"
          onClick={addColumn}
          className="mt-3 flex items-center gap-2 px-4 py-2 border border-dashed border-border text-foreground-muted hover:border-foreground hover:text-foreground transition-colors w-full justify-center"
        >
          <FaPlus className="w-3.5 h-3.5" />
          <span className="text-sm">Add Column</span>
        </button>
      )}
    </div>
  );
};

import { MdDragIndicator } from 'react-icons/md';
import { FaLock, FaLockOpen, FaTrash } from 'react-icons/fa';
import { Switch } from './Switch';
import { DataType, Schema } from '@/types/datasets';

type SchemaRowProps = {
  column: Schema;
  readOnly: boolean;
  onUpdate: <K extends keyof Schema>(field: K, value: Schema[K]) => void;
  onDelete: () => void;
};

const DATA_TYPE_OPTIONS = Object.values(DataType);

const inputClass =
  'w-full border border-neutral-300 px-2 py-1.5 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-black';

export const SchemaRow = ({ column, readOnly, onUpdate, onDelete }: SchemaRowProps) => {
  return (
    <tr className="border-b border-neutral-100">
      <td className="py-2 px-2 text-neutral-300">
        <MdDragIndicator className="w-4 h-4" />
      </td>

      <td className="py-2 px-3">
        {readOnly ? (
          <span className="text-sm font-jetbrains text-neutral-800">{column.columnName}</span>
        ) : (
          <input
            type="text"
            value={column.columnName}
            onChange={(e) => onUpdate('columnName', e.target.value)}
            placeholder="column_name"
            className={inputClass}
          />
        )}
      </td>

      <td className="py-2 px-3">
        {readOnly ? (
          <span className="text-sm text-neutral-700">{column.dataType}</span>
        ) : (
          <select
            value={column.dataType}
            onChange={(e) => onUpdate('dataType', e.target.value as DataType)}
            className={inputClass}
          >
            {DATA_TYPE_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        )}
      </td>

      <td className="py-2 px-3">
        {readOnly ? (
          column.nullable ? (
            <FaLockOpen className="text-neutral-400" />
          ) : (
            <FaLock className="text-neutral-400" />
          )
        ) : (
          <Switch value={column.nullable} onChange={(value) => onUpdate('nullable', value)} />
        )}
      </td>

      <td className="py-2 px-3">
        {readOnly ? (
          <span className="text-sm text-neutral-600">{column.description || '—'}</span>
        ) : (
          <input
            type="text"
            value={column.description}
            onChange={(e) => onUpdate('description', e.target.value)}
            placeholder="Description"
            className={inputClass}
          />
        )}
      </td>

      {!readOnly && (
        <td className="py-2 px-2">
          <button type="button" onClick={onDelete} className="p-1.5 text-neutral-400 hover:text-black">
            <FaTrash />
          </button>
        </td>
      )}
    </tr>
  );
};

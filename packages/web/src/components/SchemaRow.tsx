import { MdDragIndicator } from 'react-icons/md';
import TextInput from './TextInput';
import { SingleSelect } from './SingleSelect';
import { FaLock, FaLockOpen, FaTrash } from 'react-icons/fa';
import { Switch } from './Switch';
import { DataType, Schema } from '@/types/datasets';

type SchemaRowProps = {
  column: Schema;
  readOnly: boolean;
  onUpdate: <K extends keyof Schema>(field: K, value: Schema[K]) => void;
  onDelete: () => void;
};

export const SchemaRow = ({ column, readOnly, onUpdate, onDelete }: SchemaRowProps) => {
  const DATA_TYPE_OPTIONS = Object.values(DataType).map((value) => ({
    value,
    label: value,
  }));
  return (
    <tr className="border-b border-neutral-800/50 relative">
      <td className="py-3 px-2 text-neutral-600">
        <MdDragIndicator className="w-4 h-4" />
      </td>

      <td className="py-3 px-3">
        {readOnly ? (
          <span className="text-sm font-mono text-neutral-200">{column.columnName}</span>
        ) : (
          <TextInput
            label=""
            value={column.columnName}
            onChange={(e) => onUpdate('columnName', e.target.value)}
            placeholder="column_name"
          />
        )}
      </td>

      <td className="py-3 px-3">
        {readOnly ? (
          <span>{column.dataType}</span>
        ) : (
          <SingleSelect
            value={column.dataType}
            onChange={(value) => onUpdate('dataType', value as DataType)}
            options={DATA_TYPE_OPTIONS}
          />
        )}
      </td>

      <td className="py-3 px-3">
        {readOnly ? (
          column.nullable ? (
            <FaLockOpen />
          ) : (
            <FaLock />
          )
        ) : (
          <Switch value={column.nullable} onChange={(value) => onUpdate('nullable', value)} />
        )}
      </td>

      <td className="py-3 px-3">
        {readOnly ? (
          column.description || '—'
        ) : (
          <TextInput
            label=""
            value={column.description}
            onChange={(e) => onUpdate('description', e.target.value)}
            placeholder="Description"
          />
        )}
      </td>

      {!readOnly && (
        <td className="py-3 px-2">
          <button type="button" onClick={onDelete} className="text-neutral-500 hover:text-red-400">
            <FaTrash />
          </button>
        </td>
      )}
    </tr>
  );
};

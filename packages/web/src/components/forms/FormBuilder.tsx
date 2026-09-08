'use client';

import { useMemo, useState } from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';
import Button from '@/components/Button';
import { Switch } from '@/components/Switch';
import OptionsEditor from './OptionsEditor';
import { ALLOWED_INPUT_TYPES, INPUT_TYPE_LABELS, needsOptions } from './inputTypeRules';
import { CreateFieldPayload, DatasetForm, InputType } from '@/types/forms';
import { Column } from '@/types/datasets';

type FieldDraft = {
  enabled: boolean;
  title: string;
  input_type: InputType;
  nullable: boolean;
  options: string[];
  helpText: string;
};

function buildInitialDrafts(columns: Column[], existing?: DatasetForm): Map<string, FieldDraft> {
  const map = new Map<string, FieldDraft>();

  for (const column of columns) {
    const existingField = existing?.fields.find((f) => f.column.id === column.id);
    const allowed = ALLOWED_INPUT_TYPES[column.data_type] ?? ['text'];

    map.set(column.id, {
      enabled: !column.nullable || !!existingField,
      title: existingField?.title ?? column.name,
      input_type: existingField?.input_type ?? allowed[0],
      nullable: column.nullable ? (existingField?.nullable ?? true) : false,
      options: existingField?.options ?? [],
      helpText: existingField?.helpText ?? '',
    });
  }

  return map;
}

const FormBuilder = ({
  columns,
  existing,
  onSave,
  onCancel,
  isSaving,
}: {
  columns: Column[];
  existing?: DatasetForm;
  onSave: (payload: { name: string; description?: string; fields: CreateFieldPayload[] }) => void;
  onCancel: () => void;
  isSaving: boolean;
}) => {
  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [drafts, setDrafts] = useState<Map<string, FieldDraft>>(() =>
    buildInitialDrafts(columns, existing),
  );

  const updateDraft = (columnId: string, patch: Partial<FieldDraft>) => {
    setDrafts((prev) => {
      const next = new Map(prev);
      const current = next.get(columnId);
      if (current) next.set(columnId, { ...current, ...patch });
      return next;
    });
  };

  const missingRequiredColumns = useMemo(
    () => columns.filter((c) => !c.nullable && !drafts.get(c.id)?.enabled),
    [columns, drafts],
  );

  const hasInvalidOptions = useMemo(
    () =>
      columns.some((c) => {
        const draft = drafts.get(c.id);
        return draft?.enabled && needsOptions(draft.input_type) && draft.options.length < 2;
      }),
    [columns, drafts],
  );

  const canSave =
    name.trim().length > 0 && missingRequiredColumns.length === 0 && !hasInvalidOptions;

  const handleSave = () => {
    if (!canSave) return;

    const fields: CreateFieldPayload[] = columns
      .filter((c) => drafts.get(c.id)?.enabled)
      .map((c) => {
        const draft = drafts.get(c.id)!;
        return {
          title: draft.title.trim() || c.name,
          columnId: c.id,
          input_type: draft.input_type,
          nullable: draft.nullable,
          options: needsOptions(draft.input_type) ? draft.options : undefined,
          helpText: draft.helpText.trim() || undefined,
        };
      });

    onSave({ name: name.trim(), description: description.trim() || undefined, fields });
  };

  return (
    <div className="border border-border bg-surface">
      <div className="border-b border-border p-4">
        <p className="text-[10px] tracking-widest text-foreground-muted mb-3">
          {existing ? '■ EDIT FORM' : '■ NEW FORM'}
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-foreground-muted">Form name</label>
            <input
              className="w-full border border-border px-3 py-2 text-sm text-foreground outline-none focus:border-foreground"
              placeholder="Q1 Field Survey"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-foreground-muted">
              Description <span className="text-foreground-muted">(optional)</span>
            </label>
            <input
              className="w-full border border-border px-3 py-2 text-sm text-foreground outline-none focus:border-foreground"
              placeholder="What is this form collecting?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
      </div>

      {missingRequiredColumns.length > 0 && (
        <div className="flex items-start gap-2 border-b border-border bg-surface-secondary px-4 py-3 text-xs text-foreground">
          <FaExclamationTriangle className="mt-0.5 flex-shrink-0 text-foreground-muted" />
          <p>
            This form must ask for every required column:{' '}
            <span className="font-jetbrains font-medium">
              {missingRequiredColumns.map((c) => c.name).join(', ')}
            </span>
          </p>
        </div>
      )}

      <div className="flex flex-col divide-y divide-border">
        {columns.map((column) => {
          const draft = drafts.get(column.id);
          if (!draft) return null;
          const allowed = ALLOWED_INPUT_TYPES[column.data_type] ?? ['text'];
          const required = !column.nullable;

          return (
            <div key={column.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Switch
                    value={draft.enabled}
                    onChange={(v) => updateDraft(column.id, { enabled: v })}
                    disabled={required}
                    size="sm"
                  />
                  <div>
                    <span className="font-jetbrains text-sm text-foreground">{column.name}</span>
                    <span className="ml-2 text-[10px] uppercase tracking-wide text-foreground-muted">
                      {column.data_type}
                    </span>
                    {required && (
                      <span className="ml-2 text-[10px] uppercase tracking-wide text-foreground-muted">
                        required
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {draft.enabled && (
                <div className="mt-3 grid grid-cols-2 gap-4 pl-11">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground-muted">
                      Field label
                    </label>
                    <input
                      className="w-full border border-border px-2 py-1.5 text-sm text-foreground outline-none focus:border-foreground"
                      value={draft.title}
                      onChange={(e) => updateDraft(column.id, { title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground-muted">
                      Input type
                    </label>
                    <select
                      className="w-full border border-border px-2 py-1.5 text-sm text-foreground outline-none focus:border-foreground"
                      value={draft.input_type}
                      onChange={(e) =>
                        updateDraft(column.id, { input_type: e.target.value as InputType })
                      }
                    >
                      {allowed.map((type) => (
                        <option key={type} value={type}>
                          {INPUT_TYPE_LABELS[type]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {needsOptions(draft.input_type) && (
                    <div className="col-span-2">
                      <label className="mb-1 block text-xs font-medium text-foreground-muted">
                        Options
                      </label>
                      <OptionsEditor
                        options={draft.options}
                        onChange={(options) => updateDraft(column.id, { options })}
                      />
                    </div>
                  )}

                  <div className="col-span-2 flex items-center justify-between">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-foreground-muted">
                        Help text <span className="text-foreground-muted">(optional)</span>
                      </label>
                      <input
                        className="w-72 border border-border px-2 py-1.5 text-sm text-foreground outline-none focus:border-foreground"
                        value={draft.helpText}
                        onChange={(e) => updateDraft(column.id, { helpText: e.target.value })}
                      />
                    </div>
                    {!required && (
                      <label className="flex items-center gap-2 text-xs text-foreground-muted">
                        <Switch
                          value={!draft.nullable}
                          onChange={(v) => updateDraft(column.id, { nullable: !v })}
                          size="sm"
                        />
                        Required
                      </label>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-end gap-2 border-t border-border p-4">
        <Button onClick={onCancel} style="secondary-outlined">
          Cancel
        </Button>
        <Button onClick={handleSave} style="primary" disabled={!canSave || isSaving}>
          {isSaving ? 'Saving...' : existing ? 'Save changes' : 'Create form'}
        </Button>
      </div>
    </div>
  );
};

export default FormBuilder;

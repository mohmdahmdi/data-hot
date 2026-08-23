'use client';

import { useState } from 'react';
import { FaTags, FaTrash } from 'react-icons/fa';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import Button from '@/components/Button';
import TextInput from '@/components/TextInput';
import { SingleSelect } from '@/components/SingleSelect';
import {
  useCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from '@/hooks/admin/useCategories';
import { AdminCategory, CreateCategoryPayload } from '@/types/admin';

const EMPTY_FORM: CreateCategoryPayload = { name: '', description: '', icon: '', color: '#000000' };

const CategoriesManager = () => {
  const { Categories, isLoadingCategories } = useCategories();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<CreateCategoryPayload>(EMPTY_FORM);

  const startEdit = (category: AdminCategory) => {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description ?? '',
      icon: category.icon ?? '',
      color: category.color ?? '#000000',
      parentId: category.parentId ?? undefined,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const submit = () => {
    if (!form.name.trim()) return;
    const payload = { ...form, parentId: form.parentId || undefined };

    if (editingId !== null) {
      updateCategory.mutate(
        { id: editingId, payload },
        { onSuccess: resetForm },
      );
    } else {
      createCategory.mutate(payload, { onSuccess: resetForm });
    }
  };

  const parentOptions = [
    { value: '', label: 'No parent (root category)' },
    ...(Categories ?? [])
      .filter((c) => c.id !== editingId)
      .map((c) => ({ value: String(c.id), label: c.name })),
  ];

  return (
    <div className="grid grid-cols-3 gap-x-4">
      <div className="col-span-2 bg-surface border border-border">
        {isLoadingCategories && (
          <div className="p-4 space-y-2">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        )}

        {!isLoadingCategories && (Categories ?? []).length === 0 && (
          <div className="p-6">
            <EmptyState icon={<FaTags />} title="No categories yet" />
          </div>
        )}

        {!isLoadingCategories && (Categories ?? []).length > 0 && (
          <div className="divide-y divide-border">
            {(Categories ?? []).map((category) => (
              <div key={category.id} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 flex-shrink-0"
                    style={{ backgroundColor: category.color ?? '#000' }}
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{category.name}</p>
                    <p className="text-xs text-foreground-muted">
                      {category.parent ? `Under ${category.parent.name}` : 'Root category'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    onClick={() => startEdit(category)}
                    className="px-2 py-1 border border-border hover:border-foreground"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete category "${category.name}"?`)) {
                        deleteCategory.mutate(category.id);
                      }
                    }}
                    className="p-2 text-foreground-muted hover:text-foreground"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="col-span-1 bg-surface border border-border p-4 h-fit">
        <p className="text-sm font-medium mb-3">
          {editingId !== null ? 'Edit category' : 'New category'}
        </p>
        <div className="flex flex-col gap-y-3">
          <TextInput
            label="Name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <TextInput
            label="Description"
            value={form.description ?? ''}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          />
          <TextInput
            label="Color"
            value={form.color ?? ''}
            onChange={(e) => setForm((prev) => ({ ...prev, color: e.target.value }))}
            placeholder="#000000"
          />
          <SingleSelect
            label="Parent category"
            options={parentOptions}
            value={form.parentId ? String(form.parentId) : ''}
            onChange={(value) =>
              setForm((prev) => ({ ...prev, parentId: value ? Number(value) : undefined }))
            }
          />
          <div className="flex gap-x-2">
            <Button
              style="primary"
              onClick={submit}
              disabled={
                !form.name.trim() || createCategory.isPending || updateCategory.isPending
              }
            >
              {editingId !== null ? 'Save changes' : 'Create category'}
            </Button>
            {editingId !== null && (
              <Button style="secondary-outlined" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesManager;

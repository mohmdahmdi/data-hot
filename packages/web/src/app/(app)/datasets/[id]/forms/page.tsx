'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { FaClipboardList, FaGlobe, FaPlus, FaTrash } from 'react-icons/fa';
import { PageTitle } from '@/components/PageTitle';
import Button from '@/components/Button';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import FormBuilder from '@/components/forms/FormBuilder';
import ShareFormPanel from '@/components/forms/ShareFormPanel';
import { useDataset } from '@/hooks/useDataset';
import { useFormsByDataset } from '@/hooks/useForms';
import { useCreateForm, useDeleteForm, useUpdateForm } from '@/hooks/useFormMutations';
import { useAuth } from '@/hooks/useAuth';

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { Dataset: dataset, isLoadingDataset } = useDataset(id);
  const { Forms: forms, isLoadingForms } = useFormsByDataset(id);

  const [mode, setMode] = useState<'list' | 'create' | { editId: string }>('list');

  const createForm = useCreateForm();
  const updateForm = useUpdateForm();
  const deleteForm = useDeleteForm();

  const isOwner = !!user && !!dataset && (user.id === dataset.creatorId || user.role === 'admin');

  if (isLoadingDataset || isLoadingForms) {
    return (
      <section className="page-container">
        <Skeleton className="h-10 w-96 mb-4" />
        <Skeleton className="h-64 w-full" />
      </section>
    );
  }

  if (!dataset) {
    return (
      <section className="page-container">
        <EmptyState title="Dataset not found" />
      </section>
    );
  }

  if (!isOwner) {
    return (
      <section className="page-container">
        <EmptyState
          title="You don't have access to this dataset's forms"
          description="Only the dataset owner or an admin can create or manage forms."
        />
      </section>
    );
  }

  const editingForm =
    typeof mode === 'object' ? forms?.find((f) => f.id === mode.editId) : undefined;

  return (
    <section className="page-container">
      <div className="flex items-start justify-between">
        <PageTitle
          title="Forms"
          topClass="font-jetbrains font-light mb-2"
          subtitle={`${dataset.title} · collect structured submissions instead of file uploads`}
        />
        {mode === 'list' && (
          <Button onClick={() => setMode('create')} style="primary">
            <FaPlus />
            New form
          </Button>
        )}
      </div>

      {mode === 'create' && (
        <FormBuilder
          columns={dataset.columns}
          isSaving={createForm.isPending}
          onCancel={() => setMode('list')}
          onSave={(payload) =>
            createForm.mutate(
              { ...payload, datasetId: dataset.id },
              { onSuccess: () => setMode('list') },
            )
          }
        />
      )}

      {editingForm && (
        <div className="flex flex-col gap-y-4">
          <FormBuilder
            columns={dataset.columns}
            existing={editingForm}
            isSaving={updateForm.isPending}
            onCancel={() => setMode('list')}
            onSave={(payload) =>
              updateForm.mutate(
                { id: editingForm.id, payload },
                { onSuccess: () => setMode('list') },
              )
            }
          />
          <ShareFormPanel
            form={editingForm}
            onTogglePublic={(isPublic) =>
              updateForm.mutate({ id: editingForm.id, payload: { isPublic } })
            }
          />
        </div>
      )}

      {mode === 'list' && (
        <>
          {(!forms || forms.length === 0) && (
            <EmptyState
              icon={<FaClipboardList />}
              title="No forms yet"
              description="Build a form so contributors — including community members — can add data without uploading a file."
              action={
                <Button onClick={() => setMode('create')}>
                  <FaPlus />
                  New form
                </Button>
              }
            />
          )}

          {forms && forms.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {forms.map((form) => (
                <div key={form.id} className="border border-border bg-surface p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-jetbrains text-base font-light">{form.name}</h3>
                    {form.isPublic && (
                      <span className="flex items-center gap-1 border border-border px-2 py-1 text-[10px] uppercase tracking-wide text-foreground-muted">
                        <FaGlobe size={10} />
                        Public
                      </span>
                    )}
                  </div>
                  <p className="mt-2 min-h-10 text-sm text-foreground-muted line-clamp-2">
                    {form.description || 'No description provided.'}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-foreground-muted">
                    <span>{form.fields.length} fields</span>
                    <span className="font-jetbrains">
                      {form.submissionCount} submission{form.submissionCount === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    <button
                      onClick={() => setMode({ editId: form.id })}
                      className="text-xs text-foreground-muted hover:text-foreground"
                    >
                      Edit &amp; share
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete form "${form.name}"?`)) {
                          deleteForm.mutate({ id: form.id, datasetId: dataset.id });
                        }
                      }}
                      className="p-1 text-foreground-muted hover:text-foreground"
                      title="Delete form"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Page;

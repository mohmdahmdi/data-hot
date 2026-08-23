'use client';

import { useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { FaArrowRight, FaCheckCircle, FaDatabase } from 'react-icons/fa';
import { CornerMarks } from '@/components/decorative/decorative';
import PublicFieldInput from '@/components/forms/PublicFieldInput';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { usePublicForm, useSubmitPublicForm } from '@/hooks/usePublicForm';
import { useAuth } from '@/hooks/useAuth';

export default function PublicFormPage() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const channel = searchParams.get('channel') ?? undefined;

  const { user, isLoading: isLoadingAuth } = useAuth();
  const { Form: form, isLoadingForm, isErrorForm } = usePublicForm(id);
  const submit = useSubmitPublicForm();

  const [values, setValues] = useState<Record<string, unknown>>({});
  const [submitted, setSubmitted] = useState(false);

  if (isLoadingForm) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-xl">
          <Skeleton className="h-8 w-64 mb-4" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isErrorForm || !form) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <EmptyState
          icon={<FaDatabase />}
          title="This form isn't available"
          description="The link may be wrong, or the owner has turned off public submissions."
        />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="relative max-w-md border border-gray-300 bg-white p-10 text-center">
          <CornerMarks />
          <FaCheckCircle className="mx-auto mb-4 text-3xl text-black" />
          <h1 className="text-lg font-medium">Thanks for contributing</h1>
          <p className="mt-2 text-sm text-gray-600">
            Your submission was sent to <span className="font-jetbrains">{form.dataset.title}</span>{' '}
            and is waiting for review.
          </p>
          <button
            onClick={() => {
              setValues({});
              setSubmitted(false);
            }}
            className="mt-6 bg-black px-4 py-2 text-sm text-white hover:bg-neutral-800"
          >
            Submit another response
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    submit.mutate({ id: form.id, values, channel }, { onSuccess: () => setSubmitted(true) });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-16">
      <div className="relative mx-auto max-w-xl border border-gray-300 bg-white p-8">
        <CornerMarks />
        <p className="flex items-center gap-x-2 text-[10px] tracking-widest text-gray-500">
          <span className="h-1.5 w-1.5 bg-black" />
          CONTRIBUTING TO
        </p>
        <h1 className="mt-1 font-jetbrains text-xl font-light">{form.dataset.title}</h1>
        <h2 className="mt-4 text-lg font-medium">{form.name}</h2>
        {form.description && <p className="mt-1 text-sm text-gray-600">{form.description}</p>}

        <div className="mt-8 flex flex-col gap-y-6">
          {form.fields.map((field) => (
            <div key={field.id}>
              <label className="mb-1.5 flex items-center gap-x-1 text-xs font-medium text-gray-700">
                {field.title}
                {!field.nullable && <span className="text-gray-400">*</span>}
              </label>
              {field.helpText && <p className="mb-1.5 text-xs text-gray-400">{field.helpText}</p>}
              <PublicFieldInput
                field={field}
                value={values[field.id]}
                onChange={(value) => setValues((prev) => ({ ...prev, [field.id]: value }))}
              />
            </div>
          ))}
        </div>

        {!isLoadingAuth && !user ? (
          <div className="mt-8 border border-dashed border-gray-300 p-4 text-center">
            <p className="text-sm text-gray-700">Sign in to submit this form.</p>
            <p className="mt-1 text-xs text-gray-500">
              Every contribution is attributed to a contributor — come back to this link once
              you&rsquo;re signed in.
            </p>
            <a
              href="/auth"
              className="mt-3 inline-flex items-center gap-x-1.5 bg-black px-4 py-2 text-xs text-white hover:bg-neutral-800"
            >
              Sign in
              <FaArrowRight size={10} />
            </a>
          </div>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submit.isPending}
            className="mt-8 flex w-full items-center justify-center gap-x-2 bg-black py-3 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {submit.isPending ? 'Submitting...' : 'Submit'}
            <FaArrowRight size={12} />
          </button>
        )}
      </div>
    </div>
  );
}

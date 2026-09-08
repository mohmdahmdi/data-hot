'use client';

import React, { useMemo, useState } from 'react';
import { PageTitle } from '@/components/PageTitle';
import { StatusBadge } from '@/components/contributionTable/statusBadge';
import Button from '@/components/Button';
import {
  FaCloudUploadAlt,
  FaLock,
  FaGlobeAmericas,
  FaDatabase,
  FaCheckCircle,
  FaCircle,
  FaPlus,
  FaTimes,
  FaSave,
  FaRocket,
} from 'react-icons/fa';

type Visibility = 'public' | 'private';
type Category =
  | 'Healthcare'
  | 'Finance'
  | 'NLP'
  | 'Computer Vision'
  | 'Geospatial'
  | 'Other';

const CATEGORIES: Category[] = [
  'Healthcare',
  'Finance',
  'NLP',
  'Computer Vision',
  'Geospatial',
  'Other',
];

const LICENSES = ['CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0', 'ODC-BY', 'Proprietary'];

const Page = () => {
  const [name, setName] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [category, setCategory] = useState<Category>('Healthcare');
  const [tags, setTags] = useState<string[]>(['healthcare', 'longitudinal']);
  const [tagDraft, setTagDraft] = useState('');
  const [license, setLicense] = useState(LICENSES[0]);
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [gdpr, setGdpr] = useState(false);
  const [hipaa, setHipaa] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const slug = useMemo(
    () =>
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'your_dataset_name',
    [name]
  );

  const checklist = [
    { label: 'Dataset name', done: name.trim().length > 0 },
    { label: 'Short description', done: shortDescription.trim().length > 0 },
    { label: 'Data file uploaded', done: !!fileName },
    { label: 'License selected', done: !!license },
    { label: 'Compliance confirmed', done: gdpr || hipaa },
  ];
  const completedCount = checklist.filter((c) => c.done).length;

  const addTag = () => {
    const t = tagDraft.trim().toLowerCase().replace(/\s+/g, '-');
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setTagDraft('');
  };

  const removeTag = (t: string) => setTags(tags.filter((x) => x !== t));

  return (
    <section className="page-container">
      <div className="flex justify-between items-start flex-wrap gap-4">
        <PageTitle
          title="Create New Dataset"
          topClass="font-jetbrains font-light mb-2"
          subtitle={
            <p className="text-sm text-foreground-muted">
              Publish a new dataset to the registry. You can save a draft and come back later.
            </p>
          }
        />
        <div className="flex gap-x-2 items-center">
          <Button onClick={() => {}} style="neutral-outlined">
            <FaSave />
            Save Draft
          </Button>
          <Button onClick={() => {}}>
            <FaRocket />
            Publish Dataset
          </Button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* Main form */}
        <div className="flex flex-col gap-y-6">
          {/* Basic details */}
          <div className="border border-border p-5">
            <p className="text-[10px] tracking-widest text-foreground-muted mb-4">■ BASIC DETAILS</p>

            <div className="flex flex-col gap-y-4">
              <div>
                <p className="text-[10px] tracking-widest text-foreground-muted mb-1">DATASET NAME</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Global Hospital Records"
                  className="w-full border border-border px-3 py-2 text-sm placeholder:text-foreground-muted focus:outline-none focus:border-foreground"
                />
                <p className="text-[10px] text-foreground-muted mt-1">
                  Slug: <span className="font-mono">{slug}</span>
                </p>
              </div>

              <div>
                <p className="text-[10px] tracking-widest text-foreground-muted mb-1">
                  SHORT DESCRIPTION
                </p>
                <textarea
                  rows={3}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="One or two sentences describing what this dataset contains and who it's for..."
                  className="w-full border border-border px-3 py-2 text-sm placeholder:text-foreground-muted focus:outline-none focus:border-foreground resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] tracking-widest text-foreground-muted mb-1">CATEGORY</p>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:border-foreground"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <p className="text-[10px] tracking-widest text-foreground-muted mb-1">VISIBILITY</p>
                  <div className="flex border border-border">
                    <button
                      onClick={() => setVisibility('public')}
                      className={`flex-1 flex items-center justify-center gap-x-1.5 py-2 text-sm ${
                        visibility === 'public' ? 'bg-foreground text-background' : 'text-foreground-muted'
                      }`}
                    >
                      <FaGlobeAmericas className="text-xs" />
                      Public
                    </button>
                    <button
                      onClick={() => setVisibility('private')}
                      className={`flex-1 flex items-center justify-center gap-x-1.5 py-2 text-sm border-l border-border ${
                        visibility === 'private' ? 'bg-foreground text-background' : 'text-foreground-muted'
                      }`}
                    >
                      <FaLock className="text-xs" />
                      Private
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] tracking-widest text-foreground-muted mb-1">TAGS</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-x-1.5 text-xs px-2 py-1 border border-border text-foreground-muted"
                    >
                      #{t}
                      <button onClick={() => removeTag(t)} aria-label={`Remove tag ${t}`}>
                        <FaTimes className="text-[9px] text-foreground-muted hover:text-foreground" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-x-2">
                  <input
                    type="text"
                    value={tagDraft}
                    onChange={(e) => setTagDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    placeholder="Add a tag and press Enter"
                    className="flex-1 border border-border px-3 py-2 text-sm placeholder:text-foreground-muted focus:outline-none focus:border-foreground"
                  />
                  <Button onClick={addTag} style="neutral-outlined">
                    <FaPlus />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Data source */}
          <div className="bg-foreground text-background p-5">
            <p className="text-[10px] tracking-widest text-background/60 mb-4">■ DATA SOURCE</p>
            <label className="flex flex-col items-center justify-center gap-y-3 border-2 border-dashed border-background/30 rounded-sm py-14 px-6 cursor-pointer hover:border-background/60 transition-colors">
              <input
                type="file"
                accept=".csv,.json,.parquet,.jsonl"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
              <FaCloudUploadAlt className="text-2xl text-background/70" />
              <p className="text-sm text-background/70">
                {fileName ? fileName : 'Drag & drop CSV or JSON file here'}
              </p>
              <p className="text-xs text-background/70">or click to browse · Max 5 GB</p>
              <span className="mt-2 px-4 py-2 border border-background/30 text-xs text-background/80">
                Browse Files
              </span>
            </label>
            <div className="mt-4">
              <p className="text-[10px] tracking-widest text-background/60 mb-2">ACCEPTED FORMATS</p>
              <div className="flex gap-x-2">
                {['.csv', '.json', '.parquet', '.jsonl'].map((f) => (
                  <span
                    key={f}
                    className="px-2 py-1 border border-background/20 text-[10px] text-background/70"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* License & compliance */}
          <div className="border border-border p-5">
            <p className="text-[10px] tracking-widest text-foreground-muted mb-4">
              ■ LICENSE & COMPLIANCE
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] tracking-widest text-foreground-muted mb-1">SOURCE LICENSE</p>
                <select
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                  className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:border-foreground"
                >
                  {LICENSES.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-[10px] tracking-widest text-foreground-muted mb-1">ROW ESTIMATE</p>
                <input
                  type="text"
                  placeholder="e.g. 2,400,000"
                  className="w-full border border-border px-3 py-2 text-sm placeholder:text-foreground-muted focus:outline-none focus:border-foreground"
                />
              </div>
            </div>

            <div className="flex flex-col gap-y-2 mt-4 pt-4 border-t border-border">
              <label className="flex items-start gap-x-2 text-sm text-foreground-muted">
                <input
                  type="checkbox"
                  checked={gdpr}
                  onChange={(e) => setGdpr(e.target.checked)}
                  className="mt-0.5"
                />
                This dataset complies with GDPR data protection requirements
              </label>
              <label className="flex items-start gap-x-2 text-sm text-foreground-muted">
                <input
                  type="checkbox"
                  checked={hipaa}
                  onChange={(e) => setHipaa(e.target.checked)}
                  className="mt-0.5"
                />
                This dataset complies with HIPAA de-identification standards
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-y-6">
          {/* Live preview */}
          <div className="border border-border p-4">
            <p className="text-[10px] tracking-widest text-foreground-muted mb-3">■ LISTING PREVIEW</p>
            <div className="flex items-start gap-x-3">
              <span className="h-9 w-9 flex items-center justify-center bg-foreground text-background flex-shrink-0">
                <FaDatabase />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-x-2 flex-wrap">
                  <span className="text-sm font-medium truncate">{slug}</span>
                  <StatusBadge status={'Pending'} />
                </div>
                <p className="text-xs text-foreground-muted mt-1">
                  {shortDescription || 'Your short description will appear here.'}
                </p>
                <div className="flex items-center gap-x-2 mt-2 text-[10px] text-foreground-muted">
                  <span>{category}</span>
                  <span>·</span>
                  <span>{license}</span>
                  <span>·</span>
                  <span className="flex items-center gap-x-1">
                    {visibility === 'public' ? (
                      <FaGlobeAmericas />
                    ) : (
                      <FaLock />
                    )}
                    {visibility}
                  </span>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {tags.map((t) => (
                      <span key={t} className="text-[10px] text-blue-600">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="border border-border p-4">
            <div className="flex justify-between items-center mb-3">
              <p className="text-[10px] tracking-widest text-foreground-muted">■ PUBLISH CHECKLIST</p>
              <span className="text-xs text-foreground-muted">
                {completedCount} / {checklist.length}
              </span>
            </div>
            <ul className="flex flex-col gap-y-2">
              {checklist.map((c) => (
                <li key={c.label} className="flex items-center gap-x-2 text-sm">
                  {c.done ? (
                    <FaCheckCircle className="text-green-600 flex-shrink-0" />
                  ) : (
                    <FaCircle className="text-background/80 flex-shrink-0" />
                  )}
                  <span className={c.done ? 'text-foreground' : 'text-foreground-muted'}>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tips */}
          <div className="bg-foreground text-background p-4">
            <p className="text-[10px] tracking-widest text-foreground-muted mb-3">■ TIPS</p>
            <ul className="flex flex-col gap-y-2 text-xs text-foreground-muted list-disc list-inside">
              <li>Datasets with a clear schema get reviewed faster.</li>
              <li>Include coverage period and known caveats in the description.</li>
              <li>Public datasets are indexed and searchable once verified.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;

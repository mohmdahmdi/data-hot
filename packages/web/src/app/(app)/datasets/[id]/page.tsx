'use client';

import React, { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { PageTitle } from '@/components/PageTitle';
import { StatusBadge, mapDatasetStatus } from '@/components/contributionTable/statusBadge';
import Button from '@/components/Button';
import { FaClipboardList, FaCloudUploadAlt, FaDownload, FaFileAlt } from 'react-icons/fa';
import TabNavigator from '@/components/datasetProfile/TabNavigator';
import RecordsTable from '@/components/datasetProfile/RecordsTable';
import KeyValue from '@/components/kpi/KeyValue';
import { avatarSvg, CornerMarks, Panel } from '@/components/decorative/decorative';
import ChangelogTab from '@/components/datasetProfile/ChangeLog';
import QualityReportTab from '@/components/datasetProfile/QualityReport';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import UploadProgressBar from '@/components/UploadProgressBar';
import { useDataset } from '@/hooks/useDataset';
import { useDatasetPreview } from '@/hooks/useDatasetPreview';
import { useCreateVersion } from '@/hooks/useCreateVersion';
import { useAuth } from '@/hooks/useAuth';
import services from '@/services/clientServices';
import { formatDate } from '@/utils/formatDate';
import { formatBytes } from '@/utils/formatBytes';
import { errorMessage } from '@/utils/toasts';
import { useBreadcrumb } from '@/components/topBar/BreadcrumbContext';

const TABS: { key: string; label: string }[] = [
  { key: 'preview', label: 'Data Preview' },
  { key: 'changelog', label: 'Changelog' },
  { key: 'quality', label: 'Quality Report' },
  { key: 'lineage', label: 'Lineage' },
];

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('preview');

  const [file, setFile] = useState<File | null>(null);
  const [changelog, setChangelog] = useState('');
  const [progress, setProgress] = useState(0);

  const { Dataset: dataset, isLoadingDataset, isErrorDataset } = useDataset(id);
  useBreadcrumb(dataset?.title);

  const currentVersion = useMemo(
    () => dataset?.versions.find((v) => v.isCurrent) ?? dataset?.versions[0],
    [dataset],
  );
  const hasData = !!currentVersion;
  const isOwner = !!user && !!dataset && user.id === dataset.creatorId;

  const {
    Preview: preview,
    isLoadingPreview,
    isErrorPreview,
  } = useDatasetPreview(id, hasData && activeTab === 'preview');

  const { mutate: uploadVersion, isPending: isUploading } = useCreateVersion(
    id as string,
    setProgress,
    (message) => errorMessage(message),
  );

  const handleUpload = () => {
    if (!file) {
      errorMessage('Choose a file first');
      return;
    }
    setProgress(0);
    uploadVersion(
      { file, changelog: changelog || undefined },
      {
        onSuccess: () => {
          setFile(null);
          setChangelog('');
        },
      },
    );
  };

  const handleDownload = async () => {
    try {
      const { url } = await services.getDatasetDownloadUrl(id as string);
      window.open(url, '_blank');
    } catch {
      errorMessage('No data available to download yet');
    }
  };

  if (isLoadingDataset) {
    return (
      <section className="page-container">
        <Skeleton className="h-10 w-96 mb-4" />
        <Skeleton className="h-24 w-full mb-4" />
        <Skeleton className="h-64 w-full" />
      </section>
    );
  }

  if (isErrorDataset || !dataset) {
    return (
      <section className="page-container">
        <EmptyState
          title="Dataset not found"
          description="It may have been removed or the link is incorrect."
        />
      </section>
    );
  }

  const schema = currentVersion?.schema?.length
    ? currentVersion.schema
    : dataset.columns.map((c) => ({ name: c.name, type: c.data_type }));

  const STATS: { label: string; value: React.ReactNode }[] = [
    {
      label: 'Row Count',
      value: (currentVersion?.totalRecords ?? dataset.totalRecords).toLocaleString(),
    },
    { label: 'File Size', value: formatBytes(currentVersion?.fileSize ?? null) },
    { label: 'Columns', value: schema.length },
    { label: 'Version', value: currentVersion?.versionNumber ?? '—' },
    { label: 'Format', value: 'Parquet' },
    { label: 'License', value: dataset.license },
    { label: 'Last Updated', value: formatDate(dataset.updatedAt) },
    { label: 'Downloads', value: dataset.totalDownloads.toLocaleString() },
  ];

  const PageTitleSub = (
    <div className="flex items-center gap-x-2 flex-wrap">
      <span className="h-1 w-1 bg-foreground rounded-full" />
      {dataset.category && (
        <div className="text-foreground-muted">{dataset.category.name.toUpperCase()}</div>
      )}
      <StatusBadge status={mapDatasetStatus(dataset.status)} />
      {currentVersion && (
        <span className="p-1 bg-surface border border-border font-mono text-xs">
          {currentVersion.versionNumber}
        </span>
      )}
      <p className="text-xs text-foreground-muted">Updated {formatDate(dataset.updatedAt)}</p>
    </div>
  );

  return (
    <section className="page-container">
      <div className="flex justify-between items-start">
        <PageTitle
          title={dataset.title}
          topClass="font-jetbrains font-light mb-2"
          subtitle={PageTitleSub}
        />
        <div className="flex gap-x-2 items-center">
          {isOwner && (
            <Button
              onClick={() => {}}
              href={`/datasets/${dataset.id}/forms`}
              style="neutral-outlined"
            >
              <FaClipboardList />
              Forms
            </Button>
          )}
          <Button
            onClick={() => void handleDownload()}
            style="neutral-outlined"
            disabled={!hasData}
          >
            <FaDownload />
            Download
          </Button>
        </div>
      </div>

      <p className="text-foreground-muted max-w-5xl">
        {dataset.description || 'No description provided for this dataset yet.'}
      </p>

      {dataset.tags && dataset.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {dataset.tags.map((t) => (
            <span
              key={t}
              className="text-[10px] px-1.5 py-0.5 border border-border text-foreground-muted"
            >
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* Contribute panel — owner only */}
      {isOwner && (
        <div className="relative mt-6 bg-foreground text-background p-6 overflow-hidden">
          <CornerMarks tone="light" />
          <svg className="absolute inset-0 h-full w-full opacity-[0.07] pointer-events-none">
            <defs>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          <div className="relative mb-4 flex items-center gap-x-2">
            <span className="w-2 h-2 bg-surface-secondary" />
            <p className="text-xs tracking-widest text-background/80">
              UPLOAD A NEW VERSION OF <span className="font-jetbrains">{dataset.title}</span>
            </p>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-y-3 border-2 border-dashed border-background/30 rounded-sm py-14 px-6 hover:border-background/60 transition-colors">
              <input
                type="file"
                accept=".csv,.json,.parquet,.jsonl"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
              {file ? (
                <FaFileAlt className="text-2xl text-background/70" />
              ) : (
                <FaCloudUploadAlt className="text-2xl text-background/70" />
              )}
              <p className="text-sm text-background/70">
                {file ? file.name : 'Drag & drop CSV or JSON file here'}
              </p>
              <p className="text-xs text-background/70">
                or click to browse · converted to Parquet automatically
              </p>
              <span className="mt-2 px-4 py-2 border border-background/30 text-xs text-background/80">
                Browse Files
              </span>
            </label>

            <div className="flex flex-col gap-y-4">
              <div>
                <p className="text-[10px] tracking-widest text-background/60 mb-1">CHANGELOG</p>
                <textarea
                  rows={5}
                  value={changelog}
                  onChange={(e) => setChangelog(e.target.value)}
                  placeholder="Describe what changed in this upload — new rows, schema changes, fixes..."
                  className="w-full bg-transparent border border-background/20 px-3 py-2 text-sm placeholder:text-background/40 focus:outline-none focus:border-background/50 resize-none transition-colors"
                />
              </div>

              {isUploading && (
                <UploadProgressBar percent={progress} label="Uploading & converting" />
              )}

              <button
                onClick={handleUpload}
                disabled={isUploading || !file}
                className="group w-full bg-surface text-foreground text-sm font-medium py-3 mt-2 flex items-center justify-center gap-x-2 hover:bg-surface-secondary active:scale-[0.99] transition-all disabled:opacity-50"
              >
                <FaCloudUploadAlt className="text-xs transition-transform group-hover:-translate-y-0.5" />
                {isUploading ? 'Uploading...' : 'Upload Version'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Sidebar */}
        <div className="flex flex-col gap-y-6">
          <Panel title="DATASET STATS">
            <KeyValue
              fields={STATS.map((s) => ({
                key: s.label,
                value: (
                  <span className="font-jetbrains font-light text-xs tabular-nums">{s.value}</span>
                ),
              }))}
            />
          </Panel>

          <Panel title={`SCHEMA · ${schema.length} FIELDS`}>
            {schema.length === 0 ? (
              <p className="text-xs text-foreground-muted">No schema defined yet.</p>
            ) : (
              <ul className="flex flex-col -mx-4">
                {schema.map((f) => (
                  <li
                    key={f.name}
                    className="group relative flex justify-between items-center text-sm px-4 py-1.5 hover:bg-surface-secondary transition-colors"
                  >
                    <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-foreground scale-y-0 group-hover:scale-y-100 origin-center transition-transform" />
                    <span className="font-mono text-[13px]">{f.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 border border-border text-foreground-muted">
                      {f.type}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="CREATOR">
            <div className="flex items-center gap-x-3">
              <div
                className="h-8 w-8 bg-surface-secondary border border-border flex-shrink-0 overflow-hidden [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{
                  __html: avatarSvg(dataset.creator?.username || 'unknown'),
                }}
              />
              <div>
                <p className="text-sm font-medium">{dataset.creator?.username || 'unknown'}</p>
                <p className="text-[10px] text-foreground-muted">Dataset owner</p>
              </div>
            </div>
          </Panel>
        </div>

        {/* Main content */}
        <div className="flex flex-col">
          <TabNavigator
            tabs={TABS}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            className="mb-4"
          />

          {activeTab === 'preview' && (
            <>
              {!hasData && (
                <EmptyState
                  icon={<FaCloudUploadAlt />}
                  title="No data uploaded yet"
                  description={
                    isOwner
                      ? 'Use the panel above to upload your first CSV/JSON file — it will be converted to Parquet automatically.'
                      : 'The owner has not uploaded any data for this dataset yet.'
                  }
                />
              )}
              {hasData && isLoadingPreview && <Skeleton className="h-96 w-full" />}
              {hasData && isErrorPreview && (
                <EmptyState title="Could not load preview" description="Try refreshing the page." />
              )}
              {hasData && preview && (
                <div className="relative border border-border">
                  <CornerMarks />
                  <RecordsTable
                    columns={preview.columns}
                    rows={preview.rows}
                    totalRows={currentVersion?.totalRecords ?? 0}
                  />
                </div>
              )}
            </>
          )}

          {activeTab === 'changelog' && <ChangelogTab versions={dataset.versions} />}
          {activeTab === 'quality' && <QualityReportTab />}
          {activeTab === 'lineage' && (
            <p className="text-sm text-foreground-muted">
              Full lineage graphs (forks, merges) are not part of this MVP yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Page;

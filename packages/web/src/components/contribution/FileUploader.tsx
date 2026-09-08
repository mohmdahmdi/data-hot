'use client';

import { FaCloudUploadAlt, FaFileAlt } from 'react-icons/fa';

interface Props {
  files: File[];
  onChange: (files: File[]) => void;
}

const FileUploader = ({ files, onChange }: Props) => {
  const handleFiles = (list: FileList | null) => {
    if (!list) return;

    onChange([...files, ...Array.from(list)]);
  };

  return (
    <section className="border border-border bg-surface p-6">
      <h2 className="mb-5 text-lg font-semibold text-foreground">Dataset Files</h2>

      <label className="flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-border p-10 transition hover:border-foreground">
        <FaCloudUploadAlt className="mb-3 text-foreground-muted" size={40} />

        <p className="font-medium text-foreground">Drag & Drop dataset files</p>

        <p className="mt-1 text-sm text-foreground-muted">CSV • Parquet • ZIP • JSON</p>

        <span className="mt-4 bg-foreground px-4 py-2 text-sm text-background">Browse Files</span>

        <input type="file" multiple hidden onChange={(e) => handleFiles(e.target.files)} />
      </label>

      {!!files.length && (
        <div className="mt-6 space-y-3">
          {files.map((file) => (
            <div
              key={file.name}
              className="flex items-center justify-between border border-border p-3"
            >
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-foreground-muted" />

                <div>
                  <p className="font-jetbrains font-medium text-foreground">{file.name}</p>

                  <p className="text-xs text-foreground-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FileUploader;

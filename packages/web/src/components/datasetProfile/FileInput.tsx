import React from 'react';
import { FaCloudUploadAlt } from 'react-icons/fa';

const FileInput = () => {
  return (
    <label className="flex flex-col items-center justify-center gap-y-3 border-2 border-dashed border-border rounded-sm py-14 px-6 cursor-pointer hover:border-foreground-muted transition-colors">
      <input type="file" accept=".csv,.json,.parquet,.jsonl" className="hidden" />
      <FaCloudUploadAlt className="text-2xl text-foreground-muted" />
      <p className="text-sm text-foreground-muted">Drag & drop CSV or JSON file here</p>
      <p className="text-xs text-foreground-muted">or click to browse · Max 5 GB</p>
      <span className="mt-2 px-4 py-2 border border-border text-xs text-foreground">
        Browse Files
      </span>
      <div className="mt-4 text-center">
        <p className="text-[10px] tracking-widest text-foreground-muted mb-2">ACCEPTED FORMATS</p>
        <div className="flex gap-x-2">
          {['.csv', '.json', '.parquet', '.jsonl'].map((f) => (
            <span key={f} className="px-2 py-1 border border-border text-[10px] text-foreground-muted">
              {f}
            </span>
          ))}
        </div>
      </div>
    </label>
  );
};

export default FileInput;

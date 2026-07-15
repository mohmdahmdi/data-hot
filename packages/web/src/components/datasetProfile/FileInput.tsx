import React from 'react';
import { FaCloudUploadAlt } from 'react-icons/fa';

const FileInput = () => {
  return (
    <label className="flex flex-col items-center justify-center gap-y-3 border-2 border-dashed border-gray-600 rounded-sm py-14 px-6 cursor-pointer hover:border-gray-400 transition-colors">
      <input type="file" accept=".csv,.json,.parquet,.jsonl" className="hidden" />
      <FaCloudUploadAlt className="text-2xl text-gray-400" />
      <p className="text-sm text-gray-300">Drag & drop CSV or JSON file here</p>
      <p className="text-xs text-gray-500">or click to browse · Max 5 GB</p>
      <span className="mt-2 px-4 py-2 border border-gray-600 text-xs text-gray-200">
        Browse Files
      </span>
      <div className="mt-4 text-center">
        <p className="text-[10px] tracking-widest text-gray-500 mb-2">ACCEPTED FORMATS</p>
        <div className="flex gap-x-2">
          {['.csv', '.json', '.parquet', '.jsonl'].map((f) => (
            <span key={f} className="px-2 py-1 border border-gray-700 text-[10px] text-gray-400">
              {f}
            </span>
          ))}
        </div>
      </div>
    </label>
  );
};

export default FileInput;

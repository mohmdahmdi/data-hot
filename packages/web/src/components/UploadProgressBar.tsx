const UploadProgressBar = ({ percent, label }: { percent: number; label?: string }) => (
  <div className="w-full">
    {label && (
      <div className="mb-1 flex justify-between text-[10px] text-gray-400">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
    )}
    <div className="h-1.5 w-full overflow-hidden bg-neutral-800">
      <div
        className="h-full bg-white transition-all duration-200 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  </div>
);

export default UploadProgressBar;

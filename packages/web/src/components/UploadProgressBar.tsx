const UploadProgressBar = ({ percent, label }: { percent: number; label?: string }) => (
  <div className="w-full">
    {label && (
      <div className="mb-1 flex justify-between text-[10px] text-foreground-muted">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
    )}
    <div className="h-1.5 w-full overflow-hidden bg-surface-secondary">
      <div
        className="h-full bg-surface transition-all duration-200 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  </div>
);

export default UploadProgressBar;

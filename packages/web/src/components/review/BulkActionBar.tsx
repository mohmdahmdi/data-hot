import Button from '@/components/Button';
import { FiCheck, FiX } from 'react-icons/fi';

interface BulkActionBarProps {
  count: number;
  onApprove: () => void;
  onReject: () => void;
  onClear: () => void;
}

const BulkActionBar = ({ count, onApprove, onReject, onClear }: BulkActionBarProps) => {
  if (count === 0) return null;

  return (
    <div className="flex items-center justify-between border border-foreground bg-foreground px-4 py-2.5 text-background">
      <p className="text-xs">
        <strong>{count}</strong> contribution{count === 1 ? '' : 's'} selected
      </p>
      <div className="flex items-center gap-x-2">
        <Button onClick={onApprove} style="neutral" className="!bg-surface !text-foreground">
          <FiCheck />
          Approve selected
        </Button>
        <Button onClick={onReject} style="secondary-outlined" className="!border-background !text-background hover:!bg-background/10">
          <FiX />
          Reject selected
        </Button>
        <button onClick={onClear} className="text-xs underline text-background/70 hover:text-background px-2">
          Clear
        </button>
      </div>
    </div>
  );
};

export default BulkActionBar;

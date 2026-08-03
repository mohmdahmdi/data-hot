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
    <div className="flex items-center justify-between border border-black bg-black px-4 py-2.5 text-white">
      <p className="text-xs">
        <strong>{count}</strong> contribution{count === 1 ? '' : 's'} selected
      </p>
      <div className="flex items-center gap-x-2">
        <Button onClick={onApprove} style="neutral" className="!bg-white !text-black">
          <FiCheck />
          Approve selected
        </Button>
        <Button onClick={onReject} style="secondary-outlined" className="!border-white !text-white hover:!bg-neutral-800">
          <FiX />
          Reject selected
        </Button>
        <button onClick={onClear} className="text-xs underline text-neutral-300 hover:text-white px-2">
          Clear
        </button>
      </div>
    </div>
  );
};

export default BulkActionBar;

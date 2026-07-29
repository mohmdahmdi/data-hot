import clsx from 'clsx';

const Skeleton = ({ className }: { className?: string }) => (
  <div className={clsx('animate-pulse rounded bg-gray-200', className)} />
);

export default Skeleton;

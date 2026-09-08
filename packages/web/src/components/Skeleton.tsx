import clsx from 'clsx';

const Skeleton = ({ className }: { className?: string }) => (
  <div className={clsx('animate-pulse rounded bg-surface-secondary', className)} />
);

export default Skeleton;

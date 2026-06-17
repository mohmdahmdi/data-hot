import clsx from 'clsx';

const BreadCrumbsItem = ({ title, active }: { title: string; active?: boolean }) => {
  return (
    <div className={clsx(active && 'text-black!', 'text-neutral-300 tracking-widest font-normal')}>
      <span className='hover:cursor-pointer mr-3'>{title.toWellFormed()}</span> {!active && '/'}
    </div>
  );
};

export default BreadCrumbsItem;

import Link from 'next/link';
import clsx from 'clsx';

const BreadCrumbsItem = ({
  title,
  href,
  active,
  mono,
}: {
  title: string;
  href: string;
  active?: boolean;
  mono?: boolean;
}) => {
  const label = (
    <span className={clsx('truncate max-w-[16ch]', mono && 'font-jetbrains')}>{title}</span>
  );

  return (
    <div
      className={clsx(
        'flex items-center tracking-widest font-normal',
        active ? 'text-black!' : 'text-neutral-300',
      )}
    >
      {active ? (
        label
      ) : (
        <Link href={href} className="hover:text-neutral-500 transition-colors">
          {label}
        </Link>
      )}
      {!active && <span className="mx-3">/</span>}
    </div>
  );
};

export default BreadCrumbsItem;

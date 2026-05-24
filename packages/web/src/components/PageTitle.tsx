import clsx from 'clsx';
export function PageTitle({
  title,
  subtitle,
  children,
}: React.PropsWithChildren<{
  title: string;
  subtitle?: string;
}>) {
  const classes = clsx('font-bold text-neutral-50', {
    'text-2xl md:text-title2 ': !subtitle,
    'text-2xl': !!subtitle,
  });
  return (
    <div className="mb-5 mt-3 flex items-end justify-between md:mb-6">
      <div>
        <h1 className={classes}>{title}</h1>
        <h4 className=" text-primary-700 text-xs font-extralight">{subtitle}</h4>
      </div>
      {children}
    </div>
  );
}

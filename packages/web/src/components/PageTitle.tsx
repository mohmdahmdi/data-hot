import clsx from 'clsx';
export function PageTitle({
  title,
  subtitle,
  children,
}: React.PropsWithChildren<{
  title: string;
  subtitle?: string;
}>) {
  const classes = clsx('font-[500] text-gray-900 text-lg');
  return (
    <div className="mb-5 flex items-end justify-between md:mb-6">
      <div>
        <h1 className={classes}>{title}</h1>
        <h4 className="text-gray-500 text-xs font-extralight font-jetbrains">{subtitle}</h4>
      </div>
      {children}
    </div>
  );
}

import clsx from 'clsx';
import { ReactNode } from 'react';
export function PageTitle({
  title,
  subtitle,
  subClass,
  topClass,
  children,
}: React.PropsWithChildren<{
  title: ReactNode;
  subtitle?: ReactNode;
  subClass?: string;
  topClass?: string;
}>) {
  const classes = clsx('font-[500] text-foreground text-lg', topClass);
  const classesSub = clsx('text-foreground-muted text-xs font-extralight font-jetbrains', subClass);
  return (
    <div className="mb-5 flex items-end justify-between md:mb-6">
      <div>
        <h1 className={classes}>{title}</h1>
        <h4 className={classesSub}>{subtitle}</h4>
      </div>
      {children}
    </div>
  );
}

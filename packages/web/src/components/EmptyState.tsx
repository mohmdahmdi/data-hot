import React from 'react';

const EmptyState = ({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center gap-y-3 border border-dashed border-border bg-surface py-16 px-6 text-center">
    {icon && <span className="text-3xl text-foreground-muted">{icon}</span>}
    <p className="text-sm font-medium text-foreground">{title}</p>
    {description && <p className="max-w-sm text-xs text-foreground-muted">{description}</p>}
    {action}
  </div>
);

export default EmptyState;

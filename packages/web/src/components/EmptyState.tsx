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
  <div className="flex flex-col items-center justify-center gap-y-3 border border-dashed border-gray-300 bg-white py-16 px-6 text-center">
    {icon && <span className="text-3xl text-gray-300">{icon}</span>}
    <p className="text-sm font-medium text-gray-700">{title}</p>
    {description && <p className="max-w-sm text-xs text-gray-500">{description}</p>}
    {action}
  </div>
);

export default EmptyState;

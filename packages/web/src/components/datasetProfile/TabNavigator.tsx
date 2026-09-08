import React from 'react';
import clsx from 'clsx';

type Props = {
  tabs: { key: string; label: string }[];
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
};

const TabNavigator = ({ activeTab, setActiveTab, tabs, className }: Props) => {
  return (
    <div className={clsx('flex items-center', className)}>
      <div className=" flex items-center divide-x divide-border border border-border shrink-0">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`py-2 px-3 bg-surface shrink-0 text-sm ${
              activeTab === t.key ? 'font-medium bg-surface-secondary!' : 'text-foreground-muted'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="w-full h-px bg-border"></div>
    </div>
  );
};

export default TabNavigator;

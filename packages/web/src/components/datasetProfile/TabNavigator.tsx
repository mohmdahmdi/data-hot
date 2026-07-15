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
      <div className=" flex items-center divide-x divide-gray-100 border border-gray-300 shrink-0">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`py-2 px-3 bg-white shrink-0 text-sm ${
              activeTab === t.key ? 'font-medium bg-gray-100!' : 'text-gray-500'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="w-full h-px bg-gray-300"></div>
    </div>
  );
};

export default TabNavigator;

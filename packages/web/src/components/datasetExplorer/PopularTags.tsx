import React from 'react';
import { FaTag } from 'react-icons/fa';

const popularTags = [
  { id: 'Finance', value: 'Finance', count: 244 },
  { id: 'Tabular', value: 'Tabular', count: 122 },
  { id: 'ML', value: 'ML', count: 244 },
  { id: 'Verified', value: 'Verified', count: 182 },
  { id: 'Climate', value: 'Climate', count: 12 },
  { id: 'Logistic', value: 'Logistic', count: 123 },
  { id: 'PII', value: 'PII', count: 1456 },
  { id: 'SOC2', value: 'SOC2', count: 147 },
  { id: 'GDPR', value: 'GDPR', count: 1243 },
  { id: 'Retail', value: 'Retail', count: 56 },
];

const PopularTags = () => {
  return (
    <div className="col-span-1 flex max-h-[20vh] flex-col justify-between border border-border min-h-0 relative">
      <p className="flex text-foreground items-center gap-x-2 p-3 border-b border-border bg-surface-secondary h-14">
        <span className="w-2 h-2 bg-foreground"></span>
        <span>POPULAR TAGS</span>
      </p>
      <div className="bg-surface flex flex-wrap gap-2 p-2">
        {popularTags.map((tag) => (
          <div
            key={tag.id}
            className="flex items-center px-2 py-0.5 bg-foreground text-background gap-x-2 text-xs"
          >
            <FaTag />
            <span>{tag.value}</span>
            <span className="font-jetbrains">{tag.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularTags;

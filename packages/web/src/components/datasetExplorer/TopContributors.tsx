'use client';
import React from 'react';
import definition from '@dicebear/styles/notionists.json';
import { Avatar, Style } from '@dicebear/core';
import clsx from 'clsx';
import LevelBadge from '@/components/levels/LevelBadge';

const topContributors = [
  { id: '1', name: 'j.chen', totalContributions: 1252, ranking: 1, level: 6 },
  { id: '2', name: 'r.patel', totalContributions: 1142, ranking: 2, level: 6 },
  { id: '3', name: 'm.okafor', totalContributions: 982, ranking: 3, level: 5 },
  { id: '4', name: 'a.novak', totalContributions: 834, ranking: 4, level: 4 },
];

const TopContributors = () => {
  const style = new Style(definition);

  return (
    <div className="col-span-1 flex h-fit flex-col justify-between border border-border min-h-0 relative">
      <p className="flex text-foreground items-center gap-x-2 p-3 border-b border-border bg-surface-secondary h-14">
        <span className="w-2 h-2 bg-foreground"></span>
        <span>POPULAR TAGS</span>
      </p>
      <div className="bg-surface flex flex-col gap-2 p-2">
        {topContributors.map((tc) => {
          const avatar = new Avatar(style, {
            seed: tc.id,
            backgroundColor: '#f3f4f6',
          });
          const svg = avatar.toString();

          return (
            <div key={tc.id} className="flex items-center py-2">
              <div className="px-1 font-jetbrains text-foreground-muted">0{tc.ranking}</div>
              <div className="flex items-center w-full gap-x-2">
                <div className="w-8 h-8" dangerouslySetInnerHTML={{ __html: svg }} />
                <div>
                  <p className="font-jetbrains">@{tc.name}</p>
                  <p className="text-xs text-foreground-muted">{tc.totalContributions} Contributions</p>
                </div>
              </div>
              <LevelBadge level={tc.level} size="xs" animated={false} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopContributors;

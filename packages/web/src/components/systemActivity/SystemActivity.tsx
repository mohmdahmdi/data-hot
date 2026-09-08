import { mockActivities } from '@/data/activities';
import React from 'react';
import { PiDotsThreeBold } from 'react-icons/pi';
import SystemActivityItem from './SystemActivityItem';

const SystemActivity = () => {
  return (
    <div className="col-span-1 flex h-full justify-between border border-border flex-col min-h-0 relative">
      <div className="flex items-center justify-between p-3 border-b border-border bg-surface-secondary h-14">
        <p className="flex text-foreground items-center gap-x-2">
          <span className="w-2 h-2 bg-foreground"></span>
          <span>SYSTEM ACTIVITIES</span>
        </p>
        <p className="flex text-foreground-muted items-center gap-x-1">
          <span className="w-2 h-2 bg-foreground-muted rounded-full"></span>
          <span>Live</span>
        </p>
      </div>
      <div className="flex-1 overflow-y-scroll w-full bg-surface divide-y divide-border min-h-0">
        {mockActivities.map((activity) => (
          <SystemActivityItem activity={activity} key={`activity-${activity.id}`} />
        ))}
      </div>
      <div className="border-t border-border p-3 bg-surface-secondary w-full">
        <button className="bg-surface text-foreground-muted w-full py-1 border border-border flex justify-center items-center gap-x-1 hover:bg-surface-secondary">
          Load earlier events<PiDotsThreeBold />
        </button>
      </div>
    </div>
  );
};

export default SystemActivity;

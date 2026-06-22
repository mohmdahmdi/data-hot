import { mockActivities } from '@/data/activities';
import React from 'react';
import { PiDotsThreeBold } from 'react-icons/pi';
import SystemActivityItem from './SystemActivityItem';

const SystemActivity = () => {
  return (
    <div className="col-span-1 flex h-full justify-between border border-neutral-100 flex-col min-h-0 relative">
      <div className="flex items-center justify-between p-3 border-b border-neutral-100 bg-gray-100 h-14">
        <p className="flex text-black items-center gap-x-2">
          <span className="w-2 h-2 bg-black"></span>
          <span>SYSTEM ACTIVITIES</span>
        </p>
        <p className="flex text-gray-500 items-center gap-x-1">
          <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
          <span>Live</span>
        </p>
      </div>
      <div className="flex-1 overflow-y-scroll w-full bg-white divide-y divide-neutral-100 min-h-0">
        {mockActivities.map((activity) => (
          <SystemActivityItem activity={activity} key={`activity-${activity.id}`} />
        ))}
      </div>
      <div className="border-t border-neutral-100 p-3 bg-gray-100 w-full">
        <button className="bg-white text-gray-500 w-full py-1 border border-neutral-100 flex justify-center items-center gap-x-1 hover:bg-gray-50">
          Load earlier events<PiDotsThreeBold />
        </button>
      </div>
    </div>
  );
};

export default SystemActivity;

import { Activity } from '@/types/activityType';
import { formatDate } from '@/utils/formatDate';
import { getActivityIcon } from '@/utils/getActivityIcon';
import React from 'react';

const SystemActivityItem = ({ activity }: { activity: Activity }) => {
  return (
    <div className="flex items-center px-3 py-5 gap-x-2">
      {getActivityIcon(activity.type)}
      <div>
        {' '}
        <p className="text-md leading-tight">
          {activity.title.map((part, i) =>
            part.code ? (
              <span key={i} className="font-jetbrains text-foreground-muted">
                {part.text}
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
        </p>
        <p className='font-jetbrains text-neutral-300 text-xs'>{formatDate(activity.createdAt)}</p>
      </div>
    </div>
  );
};

export default SystemActivityItem;

import { ActivityTypeIcon } from '@/types/activityType';
import clsx from 'clsx';

const ActivityStyle = {
  VALIDATION_PASSED: 'bg-black text-white',
  REVIEW_REQUEST: 'bg-gray-700 text-white',
  USER_JOIN: 'bg-gray-500 text-white',
  VERSION_BUMP: 'bg-gray-200 text-neutral-600',
  SECURITY: 'bg-black text-white',
  PIPELINE_SYNC: 'bg-gray-700 text-white',
  TAG_UPDATE: 'bg-gray-500 text-white',
  MILESTONE_REACHED: 'bg-gray-200 text-neutral-600',
  WARNING: 'bg-black text-white',
  EXPORT_COMPLETED: 'bg-gray-200 text-neutral-600',
} as const;

export function getActivityIcon(activityType: keyof typeof ActivityTypeIcon) {
  return (
    <span className={clsx('shrink-0 w-11 h-11 flex justify-center items-center', ActivityStyle[activityType])}>
      {ActivityTypeIcon[activityType]}
    </span>
  );
}

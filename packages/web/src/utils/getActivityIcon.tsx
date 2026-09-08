import { ActivityTypeIcon } from '@/types/activityType';
import clsx from 'clsx';

const ActivityStyle = {
  VALIDATION_PASSED: 'bg-foreground text-background',
  REVIEW_REQUEST: 'bg-foreground-muted text-background',
  USER_JOIN: 'bg-foreground-muted text-background',
  VERSION_BUMP: 'bg-surface-secondary text-foreground-muted',
  SECURITY: 'bg-foreground text-background',
  PIPELINE_SYNC: 'bg-foreground-muted text-background',
  TAG_UPDATE: 'bg-foreground-muted text-background',
  MILESTONE_REACHED: 'bg-surface-secondary text-foreground-muted',
  WARNING: 'bg-foreground text-background',
  EXPORT_COMPLETED: 'bg-surface-secondary text-foreground-muted',
} as const;

export function getActivityIcon(activityType: keyof typeof ActivityTypeIcon) {
  return (
    <span className={clsx('shrink-0 w-11 h-11 flex justify-center items-center', ActivityStyle[activityType])}>
      {ActivityTypeIcon[activityType]}
    </span>
  );
}

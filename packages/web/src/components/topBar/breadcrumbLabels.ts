const LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  datasets: 'Datasets',
  'new-dataset': 'New Dataset',
  contributions: 'Contributions',
  pipelines: 'Pipelines',
  schema: 'Schema',
  governance: 'Governance',
  review: 'Review',
  lineage: 'Lineage',
  admin: 'Admin',
  users: 'Users',
  categories: 'Categories',
  reviews: 'Reviews',
  settings: 'Settings',
  profile: 'Profile',
  user: 'User',
  auth: 'Sign in',
};

export const isKnownSegment = (segment: string) =>
  Object.prototype.hasOwnProperty.call(LABELS, segment);

export const labelForSegment = (segment: string) =>
  LABELS[segment] ??
  segment
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');

export default LABELS;

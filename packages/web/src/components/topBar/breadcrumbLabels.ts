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
  blogs: 'Blog',
  new: 'New post',
  settings: 'Settings',
  profile: 'Profile',
  user: 'User',
  auth: 'Sign in',
  forms: 'Forms',
  gateway: 'Data Gateway',
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isKnownSegment = (segment: string) =>
  Object.prototype.hasOwnProperty.call(LABELS, segment);

/** A raw database id shouldn't be split on its hyphens and title-cased — that mangles it into gibberish. */
export const isUuidLike = (segment: string) => UUID_RE.test(segment);

export const labelForSegment = (segment: string) =>
  LABELS[segment] ??
  segment
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');

export default LABELS;

import { Activity } from '@/types/activityType';

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'SECURITY',
    title: [
      { text: 'Access restricted on ' },
      { text: 'biomedical_trials_2026', code: true },
      { text: ' due to ' },
      { text: 'GDPR', code: true },
      { text: ' flag' },
    ],
    createdAt: '2026-01-15T08:30:00Z',
  },
  {
    id: '2',
    type: 'PIPELINE_SYNC',
    title: [
      { text: 'Pipeline sync completed for ' },
      { text: 'supply_chain_logistics_q4', code: true },
    ],
    createdAt: '2026-01-14T23:58:00Z',
  },
  {
    id: '3',
    type: 'VERSION_BUMP',
    title: [{ text: 'Draft created: ' }, { text: 'user_behavior_stream_v1', code: true }],
    createdAt: '2026-01-14T22:10:00Z',
  },
  {
    id: '4',
    type: 'VALIDATION_PASSED',
    title: [
      { text: 'Dataset ' },
      { text: 'satellite_imagery_index', code: true },
      { text: ' verified by governance board' },
    ],
    createdAt: '2026-01-14T19:44:00Z',
  },
  {
    id: '5',
    type: 'TAG_UPDATE',
    title: [
      { text: 'Tags updated on ' },
      { text: 'alpha_transactions_2026', code: true },
      { text: ': ' },
      { text: '+SOC2', code: true },
      { text: ', ' },
      { text: '+PII', code: true },
    ],
    createdAt: '2026-01-14T17:20:00Z',
  },
  {
    id: '6',
    type: 'MILESTONE_REACHED',
    title: [
      { text: 'Reputation milestone: ' },
      { text: '8,000 pts', code: true },
      { text: ' reached — Level 4 unlocked' },
    ],
    createdAt: '2026-01-14T14:07:00Z',
  },
  {
    id: '7',
    type: 'WARNING',
    title: [
      { text: 'Ingestion warning on ' },
      { text: 'biomedical_trials_2026', code: true },
      { text: ': null column detected' },
    ],
    createdAt: '2026-01-14T11:32:00Z',
  },
  {
    id: '8',
    type: 'EXPORT_COMPLETED',
    title: [
      { text: 'Export completed for ' },
      { text: 'customer_segments_europe', code: true },
      { text: ' as CSV' },
    ],
    createdAt: '2026-01-14T10:11:00Z',
  },
  {
    id: '9',
    type: 'REVIEW_REQUEST',
    title: [{ text: 'Review requested for ' }, { text: 'fraud_detection_model_v3', code: true }],
    createdAt: '2026-01-14T09:26:00Z',
  },
  {
    id: '10',
    type: 'USER_JOIN',
    title: [
      { text: 'User ' },
      { text: 'emma.wilson@acme.ai', code: true },
      { text: ' joined workspace ' },
      { text: 'analytics-prod', code: true },
    ],
    createdAt: '2026-01-14T08:53:00Z',
  },
  {
    id: '11',
    type: 'PIPELINE_SYNC',
    title: [
      { text: 'Pipeline sync failed for ' },
      { text: 'inventory_forecast_v2', code: true },
      { text: ', retry scheduled' },
    ],
    createdAt: '2026-01-14T07:41:00Z',
  },
  {
    id: '12',
    type: 'WARNING',
    title: [{ text: 'Unexpected spike detected in ' }, { text: 'clickstream_events', code: true }],
    createdAt: '2026-01-14T06:57:00Z',
  },
  {
    id: '13',
    type: 'SECURITY',
    title: [{ text: 'Permission revoked from user ' }, { text: 'john.smith@corp.io', code: true }],
    createdAt: '2026-01-14T06:21:00Z',
  },
  {
    id: '14',
    type: 'VERSION_BUMP',
    title: [{ text: 'Published new version ' }, { text: 'recommendation_engine_v5', code: true }],
    createdAt: '2026-01-14T05:44:00Z',
  },
  {
    id: '15',
    type: 'VALIDATION_PASSED',
    title: [{ text: 'Schema validation passed for ' }, { text: 'payment_events_2026', code: true }],
    createdAt: '2026-01-14T05:18:00Z',
  },
  {
    id: '16',
    type: 'TAG_UPDATE',
    title: [
      { text: 'Applied tags ' },
      { text: '+FINANCE', code: true },
      { text: ' and ' },
      { text: '+CONFIDENTIAL', code: true },
      { text: ' to ' },
      { text: 'quarterly_revenue_q1', code: true },
    ],
    createdAt: '2026-01-14T04:33:00Z',
  },
  {
    id: '17',
    type: 'EXPORT_COMPLETED',
    title: [{ text: 'Generated PDF report for ' }, { text: 'sales_dashboard_emea', code: true }],
    createdAt: '2026-01-14T03:56:00Z',
  },
  {
    id: '18',
    type: 'USER_JOIN',
    title: [
      { text: 'User ' },
      { text: 'alice.kim@acme.ai', code: true },
      { text: ' invited to team ' },
      { text: 'risk-ops', code: true },
    ],
    createdAt: '2026-01-14T03:17:00Z',
  },
  {
    id: '19',
    type: 'REVIEW_REQUEST',
    title: [{ text: 'Approval requested for ' }, { text: 'credit_score_model_v8', code: true }],
    createdAt: '2026-01-14T02:49:00Z',
  },
  {
    id: '20',
    type: 'MILESTONE_REACHED',
    title: [
      { text: 'Workspace ' },
      { text: 'analytics-prod', code: true },
      { text: ' surpassed ' },
      { text: '1M events/day', code: true },
    ],
    createdAt: '2026-01-14T01:30:00Z',
  },
];

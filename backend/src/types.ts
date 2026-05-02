/** Shared types used across backend layers. */

export type NotificationType = 'Placement' | 'Result' | 'Event';

/** Raw shape returned by the evaluation service. */
export interface RawNotification {
  ID: string;
  Type: NotificationType;
  Message: string;
  /** Format: "YYYY-MM-DD HH:mm:ss" */
  Timestamp: string;
}

/** Notification enriched with a computed priority score. */
export interface ScoredNotification extends RawNotification {
  priorityScore: number;
}

/** Paginated notifications response returned by our API. */
export interface PaginatedNotifications {
  data: RawNotification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/** Priority inbox response returned by our API. */
export interface PriorityNotifications {
  data: ScoredNotification[];
  n: number;
  strategy: string;
}

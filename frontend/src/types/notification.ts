export type NotificationType = 'Placement' | 'Result' | 'Event';

export interface Notification {
  ID: string;
  Type: NotificationType;
  Message: string;
  Timestamp: string;
}

export interface ScoredNotification extends Notification {
  priorityScore: number;
}

export interface PaginatedResponse {
  data: Notification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PriorityResponse {
  data: ScoredNotification[];
  n: number;
  strategy: string;
}

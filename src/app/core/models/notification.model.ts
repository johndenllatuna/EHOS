export type NotificationSeverity = 'critical' | 'warning' | 'info';

export interface DeadlineNotification {
  id: string;
  title: string;
  description: string;
  moduleLabel: string;
  route: string;
  dueDate: string;
  daysRemaining: number;
  severity: NotificationSeverity;
  read: boolean;
}

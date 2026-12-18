import { Injectable, computed, signal } from '@angular/core';
import { DeadlineNotification } from '../models/notification.model';

const INITIAL_NOTIFICATIONS: DeadlineNotification[] = [
  {
    id: 'notif-1',
    title: 'DENR SMR Q4 Submission Due',
    description: 'Self-Monitoring Report (SMR) for Q4 2026 must be consolidated and uploaded to EMB.',
    moduleLabel: 'SMR/CMR Reports',
    route: '/smr-cmr-reports',
    dueDate: '2026-12-28',
    daysRemaining: 10,
    severity: 'critical',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Permit to Operate (Generator Set #2) Expiring',
    description: 'EMB Air Pollution Source & Control Installation permit renewal documents pending.',
    moduleLabel: 'Permit Monitoring',
    route: '/permits',
    dueDate: '2027-01-05',
    daysRemaining: 18,
    severity: 'critical',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Quarterly Potability Lab Testing',
    description: 'Scheduled microbial analysis (Total/Fecal Coliform, E. coli, HPC) across 14 campus fountains.',
    moduleLabel: 'Water Quality Testing',
    route: '/water-quality',
    dueDate: '2027-01-12',
    daysRemaining: 25,
    severity: 'warning',
    read: false,
  },
  {
    id: 'notif-4',
    title: 'Main Building Fire Extinguisher Inspection',
    description: 'Monthly pressure gauge and QR tag verification for 32 units in Arts & Sciences Wing.',
    moduleLabel: 'Fire Safety Equipment',
    route: '/fire-safety',
    dueDate: '2027-01-15',
    daysRemaining: 28,
    severity: 'warning',
    read: true,
  },
  {
    id: 'notif-5',
    title: 'Campus-Wide Q1 Earthquake Drill',
    description: 'Coordination checklist and evacuation marshals briefing scheduled.',
    moduleLabel: 'Earthquake & Fire Drills',
    route: '/drills',
    dueDate: '2027-01-24',
    daysRemaining: 37,
    severity: 'info',
    read: true,
  },
];

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly _notifications = signal<DeadlineNotification[]>(INITIAL_NOTIFICATIONS);

  readonly notifications = this._notifications.asReadonly();
  readonly unreadCount = computed(() => this._notifications().filter((n) => !n.read).length);
  readonly criticalCount = computed(
    () => this._notifications().filter((n) => !n.read && n.severity === 'critical').length
  );

  markAsRead(id: string): void {
    this._notifications.update((list) =>
      list.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }

  markAllAsRead(): void {
    this._notifications.update((list) => list.map((item) => ({ ...item, read: true })));
  }
}

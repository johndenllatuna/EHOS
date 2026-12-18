import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '../../../core/services/notification.service';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    <div class="relative">
      <button
        type="button"
        (click)="toggleOpen()"
        aria-label="Upcoming EHOS compliance deadlines"
        class="relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:bg-neutral-50 hover:text-black"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
          />
        </svg>

        @if (unreadCount() > 0) {
          <span
            class="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#7f1d1d] px-1 text-[10px] font-bold text-white"
          >
            {{ unreadCount() }}
          </span>
        }
      </button>

      @if (isOpen()) {
        <div
          class="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl sm:w-96"
        >
          <div class="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
            <div>
              <h3 class="text-sm font-bold text-neutral-900">Upcoming Deadlines</h3>
              <p class="text-[11px] text-neutral-500">
                {{ unreadCount() }} unread compliance notifications
              </p>
            </div>
            @if (unreadCount() > 0) {
              <button
                type="button"
                (click)="markAllRead()"
                class="text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                Mark all read
              </button>
            }
          </div>

          <div class="max-h-96 divide-y divide-neutral-100 overflow-y-auto">
            @for (item of notifications(); track item.id) {
              <button
                type="button"
                (click)="openNotification(item.id, item.route)"
                class="flex w-full flex-col gap-1.5 px-4 py-3 text-left transition hover:bg-neutral-50"
                [class.bg-neutral-50/70]="!item.read"
              >
                <div class="flex items-start justify-between gap-2">
                  <span class="text-xs font-semibold text-neutral-900">
                    @if (!item.read) {
                      <span class="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#7f1d1d] align-middle"></span>
                    }
                    {{ item.title }}
                  </span>
                  <app-status-badge
                    [tone]="item.severity === 'critical' ? 'critical' : item.severity === 'warning' ? 'warning' : 'info'"
                    [label]="item.daysRemaining + 'd left'"
                    [dot]="false"
                  />
                </div>
                <p class="text-xs leading-relaxed text-neutral-600">{{ item.description }}</p>
                <div class="flex items-center justify-between text-[11px] text-neutral-400">
                  <span>{{ item.moduleLabel }}</span>
                  <span>Due {{ item.dueDate }}</span>
                </div>
              </button>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class NotificationBellComponent {
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly isOpen = signal(false);
  readonly notifications = this.notificationService.notifications;
  readonly unreadCount = this.notificationService.unreadCount;

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.isOpen() && !this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }

  toggleOpen(): void {
    this.isOpen.update((v) => !v);
  }

  markAllRead(): void {
    this.notificationService.markAllAsRead();
  }

  openNotification(id: string, route: string): void {
    this.notificationService.markAsRead(id);
    this.isOpen.set(false);
    void this.router.navigateByUrl(route);
  }
}

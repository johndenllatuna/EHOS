import { Component, computed, input } from '@angular/core';
import { StatusTone } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span
      class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset"
      [class]="badgeClasses()"
    >
      @if (dot()) {
        <span class="h-1.5 w-1.5 rounded-full" [class]="dotClasses()"></span>
      }
      {{ label() }}
    </span>
  `,
})
export class StatusBadgeComponent {
  readonly tone = input<StatusTone>('neutral');
  readonly label = input.required<string>();
  readonly dot = input<boolean>(true);

  readonly badgeClasses = computed(() => {
    switch (this.tone()) {
      case 'compliant':
        return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
      case 'warning':
        return 'bg-amber-50 text-amber-800 ring-amber-600/20';
      case 'critical':
        return 'bg-red-50 text-red-800 ring-red-600/20';
      case 'pending':
        return 'bg-sky-50 text-sky-700 ring-sky-600/20';
      case 'info':
        return 'bg-neutral-100 text-neutral-800 ring-neutral-500/20';
      default:
        return 'bg-neutral-50 text-neutral-600 ring-neutral-400/20';
    }
  });

  readonly dotClasses = computed(() => {
    switch (this.tone()) {
      case 'compliant':
        return 'bg-emerald-600';
      case 'warning':
        return 'bg-amber-500';
      case 'critical':
        return 'bg-red-600';
      case 'pending':
        return 'bg-sky-600';
      case 'info':
        return 'bg-neutral-700';
      default:
        return 'bg-neutral-400';
    }
  });
}

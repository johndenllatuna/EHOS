import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusTone } from '../../../core/models/dashboard.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [RouterLink, StatusBadgeComponent],
  host: { class: 'block h-full' },
  template: `
    <div
      class="group flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-5 transition-all hover:border-neutral-300 hover:shadow-sm"
    >
      <!-- Full-width title (no longer squeezed by the pill) -->
      <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
        {{ label() }}
      </span>

      <!-- Main figure -->
      <div class="mt-2.5 text-2xl font-bold tracking-tight tabular-nums text-neutral-900">
        {{ value() }}
      </div>

      <!-- Context sublabel -->
      @if (sublabel()) {
        <p class="mt-1 text-xs tabular-nums text-neutral-500">{{ sublabel() }}</p>
      }

      <!-- Pill sits on its own row so text stays readable on one line -->
      @if (trendLabel()) {
        <div class="mt-3" [attr.title]="trendTitle() || null">
          <app-status-badge [tone]="tone()" [label]="trendLabel()!" [dot]="false" />
        </div>
      }

      <!-- Bottom link pinned to the exact same baseline on all 4 cards -->
      @if (route()) {
        <div class="mt-auto pt-4">
          <div class="border-t border-neutral-100 pt-3">
            <a
              [routerLink]="route()"
              class="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 transition-colors hover:text-black"
            >
              View details
              <svg class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fill-rule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clip-rule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      }
    </div>
  `,
})
export class KpiCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly sublabel = input<string>('');
  readonly trendLabel = input<string>('');
  readonly trendTitle = input<string>('');
  readonly tone = input<StatusTone>('neutral');
  readonly route = input<string | null>(null);
}
import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterSelectConfig {
  key: string;
  label: string;
  value: string;
  options: FilterOption[];
}

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap items-center gap-2.5">
        @if (showSearch()) {
          <div class="relative">
            <svg
              class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M13.5 13.5L17 17" stroke-linecap="round" />
            </svg>
            <input
              type="text"
              [ngModel]="searchQuery()"
              (ngModelChange)="searchChange.emit($event)"
              [placeholder]="searchPlaceholder()"
              class="h-9 w-56 rounded-lg border border-neutral-300 bg-white pl-9 pr-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-900"
            />
          </div>
        }

        @for (filter of filters(); track filter.key) {
          <select
            [ngModel]="filter.value"
            (ngModelChange)="selectChange.emit({ key: filter.key, value: $event })"
            [attr.aria-label]="filter.label"
            class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-700 outline-none transition focus:border-neutral-900"
          >
            @for (opt of filter.options; track opt.value) {
              <option [value]="opt.value">{{ opt.label }}</option>
            }
          </select>
        }

        @if (hasActiveFilters()) {
          <button
            type="button"
            (click)="resetFilters.emit()"
            class="h-9 rounded-lg px-2.5 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            Reset
          </button>
        }
      </div>

      <div class="flex items-center gap-2">
        <ng-content />
      </div>
    </div>
  `,
})
export class FilterBarComponent {
  readonly showSearch = input<boolean>(true);
  readonly searchQuery = input<string>('');
  readonly searchPlaceholder = input<string>('Search records...');
  readonly filters = input<FilterSelectConfig[]>([]);
  readonly hasActiveFilters = input<boolean>(false);

  readonly searchChange = output<string>();
  readonly selectChange = output<{ key: string; value: string }>();
  readonly resetFilters = output<void>();
}

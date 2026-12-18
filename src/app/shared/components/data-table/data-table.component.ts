import { Component, computed, input, output } from '@angular/core';

export interface DataTableColumn<T = Record<string, unknown>> {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
  highlight?: 'default' | 'maroon' | 'bold';
  formatter?: (row: T) => string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  template: `
    <div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs">
      <!-- Clean White Table Header -->
      @if (title()) {
        <div class="flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4 text-neutral-900">
          <h2 class="text-base font-bold tracking-tight text-neutral-900">{{ title() }}</h2>
          @if (subtitle()) {
            <span class="text-xs text-neutral-500">{{ subtitle() }}</span>
          }
        </div>
      }

      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr class="border-b border-neutral-200 bg-neutral-50">
              @for (col of columns(); track col.key; let last = $last) {
                <th
                  scope="col"
                  class="px-5 py-3 text-xs font-bold text-neutral-700"
                  [class.border-r]="!last"
                  [class.border-neutral-200]="!last"
                  [class.text-center]="(col.align ?? 'center') === 'center'"
                  [class.text-left]="col.align === 'left'"
                  [class.text-right]="col.align === 'right'"
                >
                  {{ col.label }}
                </th>
              }
            </tr>
          </thead>

          <tbody>
            @if (rows().length === 0) {
              <tr>
                <td
                  [attr.colspan]="columns().length"
                  class="px-6 py-12 text-center text-sm text-neutral-500"
                >
                  {{ emptyMessage() }}
                </td>
              </tr>
            } @else {
              @for (row of rows(); track trackByFn($index, row)) {
                <tr
                  class="border-b border-neutral-200 transition-colors last:border-b-0 hover:bg-neutral-50"
                  [class.cursor-pointer]="clickableRows()"
                  (click)="clickableRows() && rowClick.emit(row)"
                >
                  @for (col of columns(); track col.key; let first = $first; let last = $last) {
                    <td
                      class="px-5 py-3.5 text-[13px] tabular-nums"
                      [class.border-r]="!last"
                      [class.border-neutral-200]="!last"
                      [class.text-center]="(col.align ?? 'center') === 'center'"
                      [class.text-left]="col.align === 'left'"
                      [class.text-right]="col.align === 'right'"
                      [class.font-semibold]="first && col.highlight !== 'bold'"
                      [class.font-bold]="col.highlight === 'bold' || col.highlight === 'maroon'"
                      [class.text-[#9e2a2b]]="col.highlight === 'maroon'"
                      [class.text-neutral-900]="col.highlight !== 'maroon'"
                    >
                      {{ getCellValue(row, col) }}
                    </td>
                  }
                </tr>
              }
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class DataTableComponent<T extends object = Record<string, unknown>> {
  readonly title = input<string>('');
  readonly subtitle = input<string>('');
  readonly columns = input.required<DataTableColumn<T>[]>();
  readonly rows = input.required<T[]>();
  readonly emptyMessage = input<string>('No records found.');
  readonly clickableRows = input<boolean>(false);
  readonly trackByKey = input<string>('id');

  readonly rowClick = output<T>();

  trackByFn(index: number, row: T): unknown {
    const key = this.trackByKey();
    const record = row as Record<string, unknown>;
    return record[key] ?? index;
  }

  getCellValue(row: T, col: DataTableColumn<T>): string {
    if (col.formatter) {
      return col.formatter(row);
    }
    const record = row as Record<string, unknown>;
    const val = record[col.key];
    return val !== undefined && val !== null ? String(val) : '—';
  }
}

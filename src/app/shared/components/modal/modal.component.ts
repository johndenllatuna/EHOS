import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
    @if (open()) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="titleId"
        (click)="onBackdropClick($event)"
      >
        <div
          class="flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl"
          [class]="maxWidthClass()"
          (click)="$event.stopPropagation()"
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between border-b border-neutral-200 px-6 py-4">
            <div>
              <h3 [id]="titleId" class="text-lg font-bold text-neutral-900">
                {{ title() }}
              </h3>
              @if (subtitle()) {
                <p class="mt-0.5 text-xs text-neutral-500">{{ subtitle() }}</p>
              }
            </div>
            <button
              type="button"
              (click)="cancelled.emit()"
              aria-label="Close dialog"
              class="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
            >
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
                />
              </svg>
            </button>
          </div>

          <!-- Modal Body -->
          <div class="overflow-y-auto px-6 py-5">
            <ng-content />
          </div>

          <!-- Modal Footer -->
          @if (showFooter()) {
            <div class="flex items-center justify-end gap-3 border-t border-neutral-200 bg-neutral-50 px-6 py-4">
              <button
                type="button"
                (click)="cancelled.emit()"
                class="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
              >
                {{ cancelLabel() }}
              </button>
              <button
                type="button"
                [disabled]="saveDisabled()"
                (click)="saved.emit()"
                class="rounded-lg bg-[#141414] px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {{ saveLabel() }}
              </button>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  readonly open = input<boolean>(false);
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly cancelLabel = input<string>('Cancel');
  readonly saveLabel = input<string>('Save & Exit');
  readonly saveDisabled = input<boolean>(false);
  readonly showFooter = input<boolean>(true);
  readonly maxWidthClass = input<string>('max-w-lg');

  readonly cancelled = output<void>();
  readonly saved = output<void>();

  readonly titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}`;

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.open()) {
      this.cancelled.emit();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.cancelled.emit();
    }
  }
}

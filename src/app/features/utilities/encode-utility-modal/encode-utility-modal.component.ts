import { Component, computed, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateUtilityBillDto } from '../../../core/models/utility.model';
import { UtilityService } from '../../../core/services/utility.service';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

const MONTHS = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
];

@Component({
  selector: 'app-encode-utility-modal',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: './encode-utility-modal.component.html',
})
export class EncodeUtilityModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly utilityService = inject(UtilityService);

  readonly open = signal(false);
  readonly closed = output<void>();
  readonly savedBill = output<void>();

  readonly months = MONTHS;
  readonly years = [2025, 2026, 2027, 2028];
  readonly autoCalculateCost = signal(true);

  readonly form = this.fb.nonNullable.group({
    month: [1, [Validators.required, Validators.min(1), Validators.max(12)]],
    year: [2027, [Validators.required, Validators.min(2020), Validators.max(2035)]],
    electricityKwh: [43500, [Validators.required, Validators.min(0)]],
    electricityCost: [522000, [Validators.required, Validators.min(0)]],
    waterCubicMeters: [1880, [Validators.required, Validators.min(0)]],
    waterCost: [75200, [Validators.required, Validators.min(0)]],
    notes: [''],
  });

  readonly combinedPreview = computed(() => {
    // Re-read on value changes by tracking form signals or reading current values
    return this._elecCost() + this._waterCost();
  });

  private readonly _elecCost = signal(522000);
  private readonly _waterCost = signal(75200);

  constructor() {
    this.form.controls.electricityKwh.valueChanges.subscribe((kwh) => {
      if (this.autoCalculateCost() && Number.isFinite(kwh)) {
        const estimated = Math.round(kwh * 12);
        this.form.controls.electricityCost.setValue(estimated, { emitEvent: true });
      }
    });

    this.form.controls.waterCubicMeters.valueChanges.subscribe((m3) => {
      if (this.autoCalculateCost() && Number.isFinite(m3)) {
        const estimated = Math.round(m3 * 40);
        this.form.controls.waterCost.setValue(estimated, { emitEvent: true });
      }
    });

    this.form.controls.electricityCost.valueChanges.subscribe((val) => {
      this._elecCost.set(Number(val) || 0);
    });

    this.form.controls.waterCost.valueChanges.subscribe((val) => {
      this._waterCost.set(Number(val) || 0);
    });
  }

  openModal(): void {
    this.form.reset({
      month: 1,
      year: 2027,
      electricityKwh: 43500,
      electricityCost: 522000,
      waterCubicMeters: 1880,
      waterCost: 75200,
      notes: '',
    });
    this._elecCost.set(522000);
    this._waterCost.set(75200);
    this.open.set(true);
  }

  closeModal(): void {
    this.open.set(false);
    this.closed.emit();
  }

  toggleAutoCalc(checked: boolean): void {
    this.autoCalculateCost.set(checked);
    if (checked) {
      const kwh = this.form.controls.electricityKwh.value;
      const m3 = this.form.controls.waterCubicMeters.value;
      this.form.controls.electricityCost.setValue(Math.round(kwh * 12));
      this.form.controls.waterCost.setValue(Math.round(m3 * 40));
    }
  }

  onSaveAndExit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const dto: CreateUtilityBillDto = {
      month: Number(raw.month),
      year: Number(raw.year),
      electricityKwh: Number(raw.electricityKwh),
      electricityCost: Number(raw.electricityCost),
      waterCubicMeters: Number(raw.waterCubicMeters),
      waterCost: Number(raw.waterCost),
      notes: raw.notes,
    };

    this.utilityService.encodeUtilityBill(dto);
    this.open.set(false);
    this.savedBill.emit();
  }
}

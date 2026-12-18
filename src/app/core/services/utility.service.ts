import { Injectable, computed, signal } from '@angular/core';
import {
  CreateUtilityBillDto,
  LinearRegressionResult,
  UtilityDescriptiveStats,
  UtilityRecord,
} from '../models/utility.model';
import { computeLinearRegression } from '../../shared/utils/regression.util';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Initial mock dataset matching the Figma Utilities Monitoring screen verbatim.
 */
const INITIAL_UTILITY_RECORDS: UtilityRecord[] = [
  {
    id: 'util-2026-12',
    billingPeriod: 'December 2026',
    year: 2026,
    month: 12,
    electricityKwh: 42850,
    electricityCost: 514200,
    waterCubicMeters: 1840,
    waterCost: 73600,
    combinedExpense: 587800,
    encodedBy: 'A. Reyes (PCO)',
    encodedAt: '2026-12-16',
    notes: 'Year-end academic break reduced HVAC load in Main Campus.',
  },
  {
    id: 'util-2026-11',
    billingPeriod: 'November 2026',
    year: 2026,
    month: 11,
    electricityKwh: 44120,
    electricityCost: 529440,
    waterCubicMeters: 1910,
    waterCost: 76400,
    combinedExpense: 605840,
    encodedBy: 'A. Reyes (PCO)',
    encodedAt: '2026-11-18',
    notes: 'Regular semester operations.',
  },
  {
    id: 'util-2026-10',
    billingPeriod: 'October 2026',
    year: 2026,
    month: 10,
    electricityKwh: 45300,
    electricityCost: 543600,
    waterCubicMeters: 1965,
    waterCost: 78600,
    combinedExpense: 622200,
    encodedBy: 'A. Reyes (PCO)',
    encodedAt: '2026-10-19',
    notes: 'Peak cooling demand during midterm week and campus events.',
  },
  {
    id: 'util-2026-09',
    billingPeriod: 'September 2026',
    year: 2026,
    month: 9,
    electricityKwh: 43900,
    electricityCost: 526800,
    waterCubicMeters: 1890,
    waterCost: 75600,
    combinedExpense: 602400,
    encodedBy: 'A. Reyes (PCO)',
    encodedAt: '2026-09-17',
    notes: 'Baseline Q3 reading after chiller maintenance.',
  },
];

@Injectable({
  providedIn: 'root',
})
export class UtilityService {
  private readonly _records = signal<UtilityRecord[]>(INITIAL_UTILITY_RECORDS);

  /** Records sorted reverse-chronologically (latest period first) for table display */
  readonly records = computed(() =>
    [...this._records()].sort((a, b) => b.year * 100 + b.month - (a.year * 100 + a.month))
  );

  /** Chronological records (oldest -> newest) for descriptive trends and linear regression */
  readonly chronologicalRecords = computed(() =>
    [...this._records()].sort((a, b) => a.year * 100 + a.month - (b.year * 100 + b.month))
  );

  readonly descriptiveStats = computed<UtilityDescriptiveStats>(() => {
    const list = this.records();
    if (list.length === 0) {
      return {
        totalElectricityKwh: 0,
        avgElectricityKwh: 0,
        totalWaterCubicMeters: 0,
        avgWaterCubicMeters: 0,
        totalCombinedExpense: 0,
        avgCombinedExpense: 0,
        latestMonthChangePct: 0,
        electricityPerRate: 12,
        waterPerRate: 40,
      };
    }

    const count = list.length;
    const totalElectricityKwh = list.reduce((sum, r) => sum + r.electricityKwh, 0);
    const totalElectricityCost = list.reduce((sum, r) => sum + r.electricityCost, 0);
    const totalWaterCubicMeters = list.reduce((sum, r) => sum + r.waterCubicMeters, 0);
    const totalWaterCost = list.reduce((sum, r) => sum + r.waterCost, 0);
    const totalCombinedExpense = list.reduce((sum, r) => sum + r.combinedExpense, 0);

    let latestMonthChangePct = 0;
    if (list.length >= 2 && list[1].combinedExpense > 0) {
      latestMonthChangePct =
        ((list[0].combinedExpense - list[1].combinedExpense) / list[1].combinedExpense) * 100;
    }

    return {
      totalElectricityKwh,
      avgElectricityKwh: Math.round(totalElectricityKwh / count),
      totalWaterCubicMeters,
      avgWaterCubicMeters: Math.round(totalWaterCubicMeters / count),
      totalCombinedExpense,
      avgCombinedExpense: Math.round(totalCombinedExpense / count),
      latestMonthChangePct,
      electricityPerRate: totalElectricityKwh > 0 ? totalElectricityCost / totalElectricityKwh : 12,
      waterPerRate: totalWaterCubicMeters > 0 ? totalWaterCost / totalWaterCubicMeters : 40,
    };
  });

  readonly electricityRegression = computed<LinearRegressionResult>(() => {
    const series = this.chronologicalRecords();
    const futureLabels = this.getNextMonthLabels(series, 2);
    return computeLinearRegression(
      series.map((r) => ({ label: this.toShortLabel(r.year, r.month), value: r.electricityKwh })),
      futureLabels
    );
  });

  readonly waterRegression = computed<LinearRegressionResult>(() => {
    const series = this.chronologicalRecords();
    const futureLabels = this.getNextMonthLabels(series, 2);
    return computeLinearRegression(
      series.map((r) => ({ label: this.toShortLabel(r.year, r.month), value: r.waterCubicMeters })),
      futureLabels
    );
  });

  readonly expenseRegression = computed<LinearRegressionResult>(() => {
    const series = this.chronologicalRecords();
    const futureLabels = this.getNextMonthLabels(series, 2);
    return computeLinearRegression(
      series.map((r) => ({ label: this.toShortLabel(r.year, r.month), value: r.combinedExpense })),
      futureLabels
    );
  });

  readonly nextForecastPeriodLabel = computed(() => {
    const series = this.chronologicalRecords();
    if (series.length === 0) return 'Next Month';
    const last = series[series.length - 1];
    const nextMonth = last.month === 12 ? 1 : last.month + 1;
    const nextYear = last.month === 12 ? last.year + 1 : last.year;
    return `${MONTH_NAMES[nextMonth - 1]} ${nextYear}`;
  });

  /**
   * Adds or updates a monthly utility record.
   * Structured for POST /api/utilities or PUT /api/utilities/:id.
   */
  encodeUtilityBill(dto: CreateUtilityBillDto): UtilityRecord {
    const billingPeriod = `${MONTH_NAMES[dto.month - 1]} ${dto.year}`;
    const combinedExpense = dto.electricityCost + dto.waterCost;
    const id = `util-${dto.year}-${String(dto.month).padStart(2, '0')}`;

    const newRecord: UtilityRecord = {
      id,
      billingPeriod,
      year: dto.year,
      month: dto.month,
      electricityKwh: dto.electricityKwh,
      electricityCost: dto.electricityCost,
      waterCubicMeters: dto.waterCubicMeters,
      waterCost: dto.waterCost,
      combinedExpense,
      encodedBy: 'A. Reyes (PCO)',
      encodedAt: new Date().toISOString().slice(0, 10),
      notes: dto.notes?.trim() || undefined,
    };

    this._records.update((existing) => {
      const idx = existing.findIndex((r) => r.year === dto.year && r.month === dto.month);
      if (idx >= 0) {
        const copy = [...existing];
        copy[idx] = newRecord;
        return copy;
      }
      return [newRecord, ...existing];
    });

    return newRecord;
  }

  deleteUtilityBill(id: string): void {
    this._records.update((list) => list.filter((r) => r.id !== id));
  }

  private toShortLabel(year: number, month: number): string {
    return `${SHORT_MONTHS[month - 1]} ${String(year).slice(2)}`;
  }

  private getNextMonthLabels(series: UtilityRecord[], count: number): string[] {
    if (series.length === 0) return ['Next', 'Next+1'].slice(0, count);
    const last = series[series.length - 1];
    let month = last.month;
    let year = last.year;
    const labels: string[] = [];
    for (let i = 0; i < count; i++) {
      month += 1;
      if (month > 12) {
        month = 1;
        year += 1;
      }
      labels.push(`${SHORT_MONTHS[month - 1]} ${String(year).slice(2)}`);
    }
    return labels;
  }
}

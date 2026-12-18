import { DecimalPipe } from '@angular/common';
import { Component, ViewChild, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { StatusTone } from '../../core/models/dashboard.model';
import { UtilityRecord } from '../../core/models/utility.model';
import { UtilityService } from '../../core/services/utility.service';
import { DataTableColumn, DataTableComponent } from '../../shared/components/data-table/data-table.component';
import { FilterBarComponent, FilterSelectConfig } from '../../shared/components/filter-bar/filter-bar.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { EncodeUtilityModalComponent } from './encode-utility-modal/encode-utility-modal.component';

type ForecastMetric = 'electricity' | 'water' | 'expense';
type UtilitiesTab = 'records' | 'forecast';

@Component({
  selector: 'app-utilities',
  standalone: true,
  imports: [
    DecimalPipe,
    DataTableComponent,
    FilterBarComponent,
    KpiCardComponent,
    StatusBadgeComponent,
    EncodeUtilityModalComponent,
  ],
  templateUrl: './utilities.component.html',
})
export class UtilitiesComponent {
  @ViewChild(EncodeUtilityModalComponent)
  private encodeModal?: EncodeUtilityModalComponent;

  private readonly utilityService = inject(UtilityService);
  private readonly route = inject(ActivatedRoute);

  readonly allRecords = this.utilityService.records;
  readonly descriptiveStats = this.utilityService.descriptiveStats;
  readonly electricityRegression = this.utilityService.electricityRegression;
  readonly waterRegression = this.utilityService.waterRegression;
  readonly expenseRegression = this.utilityService.expenseRegression;
  readonly nextPeriodLabel = this.utilityService.nextForecastPeriodLabel;

  readonly activeTab = signal<UtilitiesTab>('records');
  readonly searchQuery = signal('');
  readonly selectedYear = signal('all');
  readonly activeMetric = signal<ForecastMetric>('electricity');
  readonly toastMessage = signal<string | null>(null);

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const tab = params.get('tab');
      this.activeTab.set(tab === 'forecast' ? 'forecast' : 'records');
    });
  }

  readonly monthsCount = computed(() => this.allRecords().length);

  readonly availableYears = computed(() => {
    const years = Array.from(new Set(this.allRecords().map((r) => String(r.year)))).sort(
      (a, b) => Number(b) - Number(a)
    );
    return [
      { label: 'All Years', value: 'all' },
      ...years.map((y) => ({ label: y, value: y })),
    ];
  });

  readonly filterConfigs = computed<FilterSelectConfig[]>(() => [
    {
      key: 'year',
      label: 'Filter by Year',
      value: this.selectedYear(),
      options: this.availableYears(),
    },
  ]);

  readonly hasActiveFilters = computed(
    () => this.searchQuery().trim().length > 0 || this.selectedYear() !== 'all'
  );

  readonly filteredRecords = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const yr = this.selectedYear();
    return this.allRecords().filter((rec) => {
      const matchesYear = yr === 'all' || String(rec.year) === yr;
      const matchesSearch =
        !q ||
        rec.billingPeriod.toLowerCase().includes(q) ||
        (rec.notes?.toLowerCase().includes(q) ?? false);
      return matchesYear && matchesSearch;
    });
  });

  readonly tableColumns: DataTableColumn<UtilityRecord>[] = [
    {
      key: 'billingPeriod',
      label: 'Billing Period',
      align: 'left',
      highlight: 'default',
    },
    {
      key: 'electricityKwh',
      label: 'Electricity (kWh)',
      align: 'right',
      highlight: 'default',
      formatter: (row) => `${row.electricityKwh.toLocaleString('en-US')} kWh`,
    },
    {
      key: 'electricityCost',
      label: 'Electricity Cost',
      align: 'right',
      highlight: 'default',
      formatter: (row) => `₱${row.electricityCost.toLocaleString('en-US')}`,
    },
    {
      key: 'waterCubicMeters',
      label: 'Water (m³)',
      align: 'right',
      highlight: 'default',
      formatter: (row) => `${row.waterCubicMeters.toLocaleString('en-US')} m³`,
    },
    {
      key: 'waterCost',
      label: 'Water Cost',
      align: 'right',
      highlight: 'default',
      formatter: (row) => `₱${row.waterCost.toLocaleString('en-US')}`,
    },
    {
      key: 'combinedExpense',
      label: 'Combined Utility Expense',
      align: 'right',
      highlight: 'bold',
      formatter: (row) => `₱${row.combinedExpense.toLocaleString('en-US')}`,
    },
  ];

  readonly electricityTrendPill = computed(() =>
    this.formatDirectionPill(this.electricityRegression().trend)
  );

  readonly waterTrendPill = computed(() =>
    this.formatDirectionPill(this.waterRegression().trend)
  );

  readonly billChangePill = computed<{ label: string; tone: StatusTone }>(() => {
    const pct = this.descriptiveStats().latestMonthChangePct;
    const absPct = Math.abs(pct).toFixed(1);
    if (pct < 0) {
      return { label: `↓ ${absPct}% lower vs last month`, tone: 'compliant' };
    }
    if (pct > 0) {
      return { label: `↑ ${absPct}% higher vs last month`, tone: 'warning' };
    }
    return { label: '0.0% unchanged vs last month', tone: 'neutral' };
  });

  readonly activeRegression = computed(() => {
    switch (this.activeMetric()) {
      case 'water':
        return this.waterRegression();
      case 'expense':
        return this.expenseRegression();
      default:
        return this.electricityRegression();
    }
  });

  readonly activeRegressionUnit = computed(() => {
    switch (this.activeMetric()) {
      case 'water':
        return 'm³';
      case 'expense':
        return '₱';
      default:
        return 'kWh';
    }
  });

  readonly activeTrendStatus = computed<{ label: string; tone: StatusTone }>(() => {
    const trend = this.activeRegression().trend;
    if (trend === 'decreasing') return { label: 'Usage falling', tone: 'compliant' };
    if (trend === 'increasing') return { label: 'Usage rising', tone: 'warning' };
    return { label: 'Stable', tone: 'neutral' };
  });

  readonly activeReliability = computed(() => {
    const r2 = this.activeRegression().rSquared;
    return {
      rSquared: r2,
      rating: this.getReliabilityRating(r2).text,
    };
  });

  readonly formattedMonthlyChange = computed(() => {
    const slope = Math.round(this.activeRegression().slope);
    const sign = slope > 0 ? '+' : slope < 0 ? '-' : '';
    const absVal = Math.abs(slope).toLocaleString('en-US');
    if (this.activeMetric() === 'expense') {
      return `${sign}₱${absVal} / mo`;
    }
    return `${sign}${absVal} ${this.activeRegressionUnit()} / mo`;
  });

  readonly chartSvg = computed(() => {
    const series = this.activeRegression().projectedSeries;
    if (series.length === 0) {
      return { actualPoints: '', regressionPoints: '', nodes: [], yTicks: [] };
    }

    const width = 580;
    const height = 220;
    const padLeft = 64;
    const padRight = 32;
    const padTop = 32;
    const padBottom = 38;

    const allValues = series.flatMap((s) => [s.actual ?? s.projected, s.projected]);
    const minVal = Math.min(...allValues) * 0.94;
    const maxVal = Math.max(...allValues) * 1.04;
    const span = Math.max(1, maxVal - minVal);
    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padTop - padBottom;
    const stepX = series.length > 1 ? plotWidth / (series.length - 1) : 0;

    const toY = (v: number) => height - padBottom - ((v - minVal) / span) * plotHeight;

    const yTicks = [maxVal, (minVal + maxVal) / 2, minVal].map((val) => ({
      y: Math.round(toY(val)),
      label: this.formatAxisTick(val),
    }));

    const nodes = series.map((pt, idx) => {
      const x = Math.round(padLeft + idx * stepX);
      const yActual = pt.actual !== null ? Math.round(toY(pt.actual)) : null;
      const yProj = Math.round(toY(pt.projected));

      let labelY = yProj - 11;
      if (yActual !== null) {
        // Offset above or below actual dot so the dashed regression line doesn't cross the text
        labelY = yProj < yActual ? yActual + 16 : yActual - 11;
      } else if (yProj < padTop + 14) {
        labelY = yProj + 16;
      }

      return {
        label: pt.label,
        x,
        yActual,
        yProj,
        labelY,
        actual: pt.actual,
        projected: pt.projected,
      };
    });

    return {
      actualPoints: nodes
        .filter((n) => n.yActual !== null)
        .map((n) => `${n.x},${n.yActual}`)
        .join(' '),
      regressionPoints: nodes.map((n) => `${n.x},${n.yProj}`).join(' '),
      nodes,
      yTicks,
    };
  });

  onFilterSelect(change: { key: string; value: string }): void {
    if (change.key === 'year') {
      this.selectedYear.set(change.value);
    }
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedYear.set('all');
  }

  openEncodeModal(): void {
    this.encodeModal?.openModal();
  }

  onBillSaved(): void {
    this.toastMessage.set('Monthly utility bill saved and next-month estimate updated.');
    setTimeout(() => this.toastMessage.set(null), 4000);
  }

  setActiveTab(tab: UtilitiesTab): void {
    this.activeTab.set(tab);
  }

  setActiveMetric(metric: ForecastMetric): void {
    this.activeMetric.set(metric);
  }

  private formatDirectionPill(trend: 'increasing' | 'decreasing' | 'stable'): {
    label: string;
    tone: StatusTone;
  } {
    if (trend === 'decreasing') {
      return { label: '↓ Usage trending down', tone: 'compliant' };
    }
    if (trend === 'increasing') {
      return { label: '↑ Usage trending up', tone: 'warning' };
    }
    return { label: 'Usage steady', tone: 'neutral' };
  }

  private getReliabilityRating(r2: number): { text: string; tone: StatusTone } {
    if (r2 >= 0.7) {
      return { text: 'High reliability', tone: 'compliant' };
    }
    if (r2 >= 0.4) {
      return { text: 'Moderate reliability', tone: 'info' };
    }
    return { text: 'Low reliability', tone: 'warning' };
  }

  private formatAxisTick(value: number): string {
    const rounded = Math.round(value);
    if (this.activeMetric() === 'expense') {
      if (rounded >= 1000) return `₱${Math.round(rounded / 1000)}k`;
      return `₱${rounded}`;
    }
    if (rounded >= 10000) {
      return `${(rounded / 1000).toFixed(1)}k`;
    }
    return rounded.toLocaleString('en-US');
  }
}

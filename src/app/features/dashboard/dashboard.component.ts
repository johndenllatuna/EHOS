import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard.service';
import { UtilityService } from '../../core/services/utility.service';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

type ChartMode = 'waste' | 'utilities';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe, RouterLink, KpiCardComponent, StatusBadgeComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly dashboardService = inject(DashboardService);
  private readonly utilityService = inject(UtilityService);

  readonly kpis = this.dashboardService.kpis;
  readonly alerts = this.dashboardService.complianceAlerts;
  readonly wasteSeries = this.dashboardService.wasteSeries;
  readonly utilitySeries = this.utilityService.chronologicalRecords;
  readonly forecastPreviews = this.dashboardService.forecastPreviews;
  readonly wasteRegression = this.dashboardService.wasteRegression;

  readonly activeChart = signal<ChartMode>('waste');

  readonly maxWasteTotal = computed(() =>
    Math.max(1, ...this.wasteSeries().map((w) => w.totalKg))
  );

  readonly maxElectricityKwh = computed(() =>
    Math.max(1, ...this.utilitySeries().map((u) => u.electricityKwh))
  );

  /** SVG polyline points for the waste actuals & regression preview */
  readonly wasteTrendSvg = computed(() => {
    const series = this.wasteRegression().projectedSeries;
    if (series.length === 0) return { actualPoints: '', forecastPoints: '', nodes: [] };

    const width = 460;
    const height = 140;
    const padX = 28;
    const padY = 18;
    const allVals = series.flatMap((s) => [s.actual ?? s.projected, s.projected]);
    const minVal = Math.min(...allVals) * 0.92;
    const maxVal = Math.max(...allVals) * 1.04;
    const span = Math.max(1, maxVal - minVal);
    const stepX = series.length > 1 ? (width - padX * 2) / (series.length - 1) : 0;

    const toY = (v: number) => height - padY - ((v - minVal) / span) * (height - padY * 2);

    const nodes = series.map((pt, idx) => {
      const x = Math.round(padX + idx * stepX);
      const yActual = pt.actual !== null ? Math.round(toY(pt.actual)) : null;
      const yProj = Math.round(toY(pt.projected));
      return {
        label: pt.label,
        x,
        yActual,
        yProj,
        actual: pt.actual,
        projected: pt.projected,
      };
    });

    const actualPoints = nodes
      .filter((n) => n.yActual !== null)
      .map((n) => `${n.x},${n.yActual}`)
      .join(' ');

    const forecastPoints = nodes.map((n) => `${n.x},${n.yProj}`).join(' ');

    return { actualPoints, forecastPoints, nodes };
  });

  setChartMode(mode: ChartMode): void {
    this.activeChart.set(mode);
  }

  hazardousBarHeight(hazardousKg: number): number {
    return Math.max(4, (hazardousKg / this.maxWasteTotal()) * 145);
  }
}

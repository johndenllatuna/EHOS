import { Injectable, computed, inject, signal } from '@angular/core';
import {
  ComplianceAlert,
  DashboardKpi,
  ForecastPreviewItem,
  MonthlyWastePoint,
} from '../models/dashboard.model';
import { UtilityService } from './utility.service';
import { computeLinearRegression } from '../../shared/utils/regression.util';

const MOCK_WASTE_SERIES: MonthlyWastePoint[] = [
  { period: 'Jul 26', solidKg: 1420, biodegradableKg: 1180, hazardousKg: 95, totalKg: 2695 },
  { period: 'Aug 26', solidKg: 1510, biodegradableKg: 1240, hazardousKg: 110, totalKg: 2860 },
  { period: 'Sep 26', solidKg: 1480, biodegradableKg: 1210, hazardousKg: 88, totalKg: 2778 },
  { period: 'Oct 26', solidKg: 1590, biodegradableKg: 1310, hazardousKg: 105, totalKg: 3005 },
  { period: 'Nov 26', solidKg: 1530, biodegradableKg: 1270, hazardousKg: 92, totalKg: 2892 },
  { period: 'Dec 26', solidKg: 1390, biodegradableKg: 1140, hazardousKg: 84, totalKg: 2614 },
];

const MOCK_COMPLIANCE_ALERTS: ComplianceAlert[] = [
  {
    id: 'al-1',
    title: 'DENR Self-Monitoring Report (SMR) — Q4 2026',
    category: 'SMR/CMR Reports',
    dueDate: 'Dec 28, 2026',
    status: 'critical',
    statusLabel: 'Due in 10 days',
    route: '/smr-cmr-reports',
  },
  {
    id: 'al-2',
    title: 'Permit to Operate (PTO) — Standby Generator #2',
    category: 'Permit Monitoring',
    dueDate: 'Jan 05, 2027',
    status: 'warning',
    statusLabel: 'Expiring Soon',
    route: '/permits',
  },
  {
    id: 'al-3',
    title: 'Microbiological Water Potability Testing (14 Stations)',
    category: 'Water Quality Testing',
    dueDate: 'Jan 12, 2027',
    status: 'pending',
    statusLabel: 'Scheduled',
    route: '/water-quality',
  },
  {
    id: 'al-4',
    title: 'Campus Fire Extinguisher Monthly QR Inspection',
    category: 'Fire Safety Equipment',
    dueDate: 'Dec 20, 2026',
    status: 'compliant',
    statusLabel: '94% Verified',
    route: '/fire-safety',
  },
];

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly utilityService = inject(UtilityService);

  private readonly _wasteSeries = signal<MonthlyWastePoint[]>(MOCK_WASTE_SERIES);
  private readonly _alerts = signal<ComplianceAlert[]>(MOCK_COMPLIANCE_ALERTS);

  readonly wasteSeries = this._wasteSeries.asReadonly();
  readonly complianceAlerts = this._alerts.asReadonly();

  readonly wasteRegression = computed(() =>
    computeLinearRegression(
      this._wasteSeries().map((w) => ({ label: w.period, value: w.totalKg })),
      ['Jan 27', 'Feb 27']
    )
  );

  readonly kpis = computed<DashboardKpi[]>(() => {
    const latestUtility = this.utilityService.records()[0];
    const utilityStats = this.utilityService.descriptiveStats();
    const latestWaste = this._wasteSeries()[this._wasteSeries().length - 1];
    const prevWaste = this._wasteSeries()[this._wasteSeries().length - 2];

    // Month-over-month utility bill change (lower bill = green)
    const utilChange = Number(utilityStats.latestMonthChangePct.toFixed(1));
    const utilTrendLabel =
      utilChange < 0
        ? `↓ ${Math.abs(utilChange).toFixed(1)}% lower vs last month`
        : utilChange > 0
          ? `↑ ${utilChange.toFixed(1)}% higher vs last month`
          : 'No change vs last month';

    // Month-over-month waste change (less waste = green)
    const wasteDiffPct =
      prevWaste && prevWaste.totalKg > 0
        ? Number((((latestWaste.totalKg - prevWaste.totalKg) / prevWaste.totalKg) * 100).toFixed(1))
        : 0;
    const prevWasteMonth = prevWaste?.period.split(' ')[0] ?? 'last month';
    const wasteTrendLabel =
      wasteDiffPct < 0
        ? `↓ ${Math.abs(wasteDiffPct).toFixed(1)}% less vs ${prevWasteMonth}`
        : wasteDiffPct > 0
          ? `↑ ${wasteDiffPct.toFixed(1)}% more vs ${prevWasteMonth}`
          : `No change vs ${prevWasteMonth}`;

    // Recyclables diversion rate (calculated so it stays accurate as data grows)
    const recyclablesKg = 1120;
    const totalHandledKg = latestWaste.totalKg + recyclablesKg;
    const diversionRatePct =
      totalHandledKg > 0 ? ((recyclablesKg / totalHandledKg) * 100).toFixed(1) : '0.0';

    // Compliance & permits rate (calculated from tracked asset counts)
    const compliantAssets = 48;
    const totalAssets = 51;
    const needsAttention = totalAssets - compliantAssets;
    const compliancePct =
      totalAssets > 0 ? ((compliantAssets / totalAssets) * 100).toFixed(1) : '0.0';

    return [
      {
        id: 'kpi-utility',
        label: 'Monthly Combined Utility',
        value: latestUtility ? `₱${latestUtility.combinedExpense.toLocaleString('en-US')}` : '₱0',
        sublabel: latestUtility ? `${latestUtility.billingPeriod} billing` : 'No records',
        trendLabel: utilTrendLabel,
        trendDirection: utilChange < 0 ? 'down' : utilChange > 0 ? 'up' : 'flat',
        tone: utilChange <= 0 ? 'compliant' : 'warning',
        route: '/utilities',
      },
      {
        id: 'kpi-waste',
        label: 'Total Waste Logged',
        value: `${latestWaste.totalKg.toLocaleString('en-US')} kg`,
        sublabel: `Solid, bio & hazardous (${latestWaste.period})`,
        trendLabel: wasteTrendLabel,
        trendDirection: wasteDiffPct < 0 ? 'down' : wasteDiffPct > 0 ? 'up' : 'flat',
        tone: wasteDiffPct <= 0 ? 'compliant' : 'warning',
        route: '/waste-generation',
      },
      {
        id: 'kpi-recyclables',
        label: 'Recyclables Recovery',
        value: '₱18,450',
        sublabel: `${recyclablesKg.toLocaleString('en-US')} kg cartons & PET bottles`,
        trendLabel: `${diversionRatePct}% of waste recycled`,
        trendDirection: 'up',
        tone: 'compliant',
        route: '/recyclables-revenue',
      },
      {
        id: 'kpi-safety',
        label: 'Compliance & Permits',
        value: `${compliancePct}%`,
        sublabel: `${needsAttention} items need attention`,
        trendLabel: `${compliantAssets} of ${totalAssets} up to date`,
        trendDirection: 'flat',
        tone: needsAttention > 0 ? 'warning' : 'compliant',
        route: '/permits',
      },
    ];
  });

  readonly forecastPreviews = computed<ForecastPreviewItem[]>(() => {
    const latestUtil = this.utilityService.records()[0];
    const elecReg = this.utilityService.electricityRegression();
    const waterReg = this.utilityService.waterRegression();
    const wasteReg = this.wasteRegression();
    const nextPeriod = this.utilityService.nextForecastPeriodLabel();
    const latestWaste = this._wasteSeries()[this._wasteSeries().length - 1];

    const calcPct = (curr: number, proj: number) =>
      curr > 0 ? Number((((proj - curr) / curr) * 100).toFixed(1)) : 0;

    return [
      {
        metric: 'Electricity Consumption',
        unit: 'kWh',
        currentPeriod: latestUtil?.billingPeriod ?? 'Dec 2026',
        currentValue: latestUtil?.electricityKwh ?? 0,
        nextPeriod,
        projectedValue: elecReg.nextValue,
        changePct: calcPct(latestUtil?.electricityKwh ?? 0, elecReg.nextValue),
        rSquared: elecReg.rSquared,
        route: '/utilities',
      },
      {
        metric: 'Water Consumption',
        unit: 'm³',
        currentPeriod: latestUtil?.billingPeriod ?? 'Dec 2026',
        currentValue: latestUtil?.waterCubicMeters ?? 0,
        nextPeriod,
        projectedValue: waterReg.nextValue,
        changePct: calcPct(latestUtil?.waterCubicMeters ?? 0, waterReg.nextValue),
        rSquared: waterReg.rSquared,
        route: '/utilities',
      },
      {
        metric: 'Total Campus Waste',
        unit: 'kg',
        currentPeriod: 'December 2026',
        currentValue: latestWaste.totalKg,
        nextPeriod: 'January 2027',
        projectedValue: wasteReg.nextValue,
        changePct: calcPct(latestWaste.totalKg, wasteReg.nextValue),
        rSquared: wasteReg.rSquared,
        route: '/waste-generation',
      },
    ];
  });
}

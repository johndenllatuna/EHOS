export type StatusTone = 'compliant' | 'warning' | 'critical' | 'pending' | 'info' | 'neutral';

export interface DashboardKpi {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  trendLabel: string;
  trendDirection: 'up' | 'down' | 'flat';
  tone: StatusTone;
  route: string;
}

export interface ComplianceAlert {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  status: StatusTone;
  statusLabel: string;
  route: string;
}

export interface MonthlyWastePoint {
  period: string;
  solidKg: number;
  biodegradableKg: number;
  hazardousKg: number;
  totalKg: number;
}

export interface ForecastPreviewItem {
  metric: string;
  unit: string;
  currentPeriod: string;
  currentValue: number;
  nextPeriod: string;
  projectedValue: number;
  changePct: number;
  rSquared: number;
  route: string;
}

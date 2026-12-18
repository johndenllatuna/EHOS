export interface UtilityRecord {
  id: string;
  billingPeriod: string;
  year: number;
  month: number; // 1-12
  electricityKwh: number;
  electricityCost: number;
  waterCubicMeters: number;
  waterCost: number;
  combinedExpense: number;
  encodedBy: string;
  encodedAt: string;
  notes?: string;
}

export interface CreateUtilityBillDto {
  year: number;
  month: number;
  electricityKwh: number;
  electricityCost: number;
  waterCubicMeters: number;
  waterCost: number;
  notes?: string;
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  rSquared: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  nextValue: number;
  projectedSeries: { label: string; actual: number | null; projected: number }[];
}

export interface UtilityDescriptiveStats {
  totalElectricityKwh: number;
  avgElectricityKwh: number;
  totalWaterCubicMeters: number;
  avgWaterCubicMeters: number;
  totalCombinedExpense: number;
  avgCombinedExpense: number;
  latestMonthChangePct: number;
  electricityPerRate: number;
  waterPerRate: number;
}

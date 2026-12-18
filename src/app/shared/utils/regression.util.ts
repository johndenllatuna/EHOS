import { LinearRegressionResult } from '../../core/models/utility.model';

export interface RegressionPointInput {
  label: string;
  value: number;
}

/**
 * Computes Ordinary Least Squares (OLS) linear regression on chronologically ordered points
 * and produces fitted values plus one or more future forecast points.
 */
export function computeLinearRegression(
  points: RegressionPointInput[],
  futureLabels: string[]
): LinearRegressionResult {
  const n = points.length;
  if (n === 0) {
    return {
      slope: 0,
      intercept: 0,
      rSquared: 0,
      trend: 'stable',
      nextValue: 0,
      projectedSeries: [],
    };
  }

  if (n === 1) {
    const val = points[0].value;
    return {
      slope: 0,
      intercept: val,
      rSquared: 1,
      trend: 'stable',
      nextValue: val,
      projectedSeries: [
        { label: points[0].label, actual: val, projected: val },
        ...futureLabels.map((label) => ({ label, actual: null, projected: val })),
      ],
    };
  }

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (let i = 0; i < n; i++) {
    const x = i;
    const y = points[i].value;
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  }

  const denominator = n * sumXX - sumX * sumX;
  const slope = denominator !== 0 ? (n * sumXY - sumX * sumY) / denominator : 0;
  const intercept = (sumY - slope * sumX) / n;

  const meanY = sumY / n;
  let ssTot = 0;
  let ssRes = 0;

  const projectedSeries: { label: string; actual: number | null; projected: number }[] = [];

  for (let i = 0; i < n; i++) {
    const y = points[i].value;
    const yHat = slope * i + intercept;
    ssTot += (y - meanY) ** 2;
    ssRes += (y - yHat) ** 2;
    projectedSeries.push({
      label: points[i].label,
      actual: y,
      projected: Math.max(0, Math.round(yHat)),
    });
  }

  const rSquared = ssTot > 0 ? Math.max(0, Math.min(1, 1 - ssRes / ssTot)) : 1;

  for (let f = 0; f < futureLabels.length; f++) {
    const futureX = n + f;
    projectedSeries.push({
      label: futureLabels[f],
      actual: null,
      projected: Math.max(0, Math.round(slope * futureX + intercept)),
    });
  }

  const nextValue = Math.max(0, Math.round(slope * n + intercept));
  const relativeSlope = meanY !== 0 ? Math.abs(slope) / meanY : 0;
  const trend: 'increasing' | 'decreasing' | 'stable' =
    relativeSlope < 0.005 ? 'stable' : slope > 0 ? 'increasing' : 'decreasing';

  return {
    slope,
    intercept,
    rSquared,
    trend,
    nextValue,
    projectedSeries,
  };
}

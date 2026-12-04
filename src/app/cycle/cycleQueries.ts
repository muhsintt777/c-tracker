import { analyzeCycle, periodDuration } from '@/domain/cycle/calculations';
import type { CycleAnalysis, Period } from '@/domain/cycle/types';

export function getCycleAnalysis(
  periods: Period[],
  today: string,
): CycleAnalysis {
  return analyzeCycle(periods, today);
}

export function getPeriodDuration(startDate: string, endDate: string): number {
  return periodDuration(startDate, endDate);
}

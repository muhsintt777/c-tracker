import { analyzeCycle, periodDuration } from '@/domain/cycle/calculations';
import type { Period } from '@/domain/cycle/types';
import type { CycleAnalysisDto, PeriodDto } from '@/app/cycle/types';

function toDomainPeriod(period: PeriodDto): Period {
  return {
    id: period.id,
    startDate: period.startDate,
    endDate: period.endDate,
  };
}

export function getCycleAnalysis(
  periods: PeriodDto[],
  today: string,
): CycleAnalysisDto {
  const analysis = analyzeCycle(periods.map(toDomainPeriod), today);
  return {
    prediction: analysis.prediction,
    validPeriods: analysis.validPeriods.map((period) => ({ ...period })),
    issues: [...analysis.issues],
  };
}

export function getPeriodDuration(startDate: string, endDate: string): number {
  return periodDuration(startDate, endDate);
}

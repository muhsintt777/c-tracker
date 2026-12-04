export interface PeriodDto {
  id: string;
  startDate: string;
  endDate: string | null;
}

export interface CyclePredictionDto {
  estimatedDate: string;
  cycleLength: number;
  daysUntil: number;
  isPreliminary: boolean;
  intervalsUsed: number;
  status: 'upcoming' | 'due' | 'overdue';
}

export interface CycleAnalysisDto {
  prediction: CyclePredictionDto | null;
  validPeriods: PeriodDto[];
  issues: string[];
}

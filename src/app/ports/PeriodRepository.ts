import type { PeriodDto } from '@/app/cycle/types';

export interface PeriodRepository {
  subscribe(
    userId: string,
    onPeriods: (periods: PeriodDto[]) => void,
    onError: (error: Error) => void,
  ): () => void;
  create(userId: string, startDate: string): Promise<void>;
  update(userId: string, period: PeriodDto): Promise<void>;
  remove(userId: string, periodId: string): Promise<void>;
}

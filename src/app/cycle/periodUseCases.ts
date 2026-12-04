import {
  overlapsAnotherPeriod,
  validatePeriod,
} from '@/domain/cycle/calculations';
import type { Period } from '@/domain/cycle/types';
import type { PeriodDto } from '@/app/cycle/types';
import type { PeriodRepository } from '@/app/ports/PeriodRepository';

function toDomainPeriod(period: PeriodDto): Period {
  return {
    id: period.id,
    startDate: period.startDate,
    endDate: period.endDate,
  };
}

function validate(
  period: PeriodDto,
  periods: PeriodDto[],
  excludedId?: string,
) {
  const domainPeriod = toDomainPeriod(period);
  const domainPeriods = periods.map(toDomainPeriod);
  const error = validatePeriod(domainPeriod);
  if (error) throw new Error(error);
  if (overlapsAnotherPeriod(domainPeriod, domainPeriods, excludedId)) {
    throw new Error('This period overlaps another recorded period.');
  }
}

export function subscribeToPeriods(
  repository: PeriodRepository,
  userId: string,
  onPeriods: (periods: PeriodDto[]) => void,
  onError: (error: Error) => void,
) {
  return repository.subscribe(userId, onPeriods, onError);
}

export async function startPeriod(
  repository: PeriodRepository,
  userId: string,
  periods: PeriodDto[],
  startDate: string,
): Promise<void> {
  validate({ id: 'new-period', startDate, endDate: null }, periods);
  await repository.create(userId, startDate);
}

export async function savePeriod(
  repository: PeriodRepository,
  userId: string,
  periods: PeriodDto[],
  period: PeriodDto,
): Promise<void> {
  validate(period, periods, period.id);
  await repository.update(userId, period);
}

export async function deletePeriod(
  repository: PeriodRepository,
  userId: string,
  periodId: string,
): Promise<void> {
  await repository.remove(userId, periodId);
}

export function createPeriodUseCases(repository: PeriodRepository) {
  return {
    subscribe(
      userId: string,
      onPeriods: (periods: PeriodDto[]) => void,
      onError: (error: Error) => void,
    ) {
      return subscribeToPeriods(repository, userId, onPeriods, onError);
    },
    start(userId: string, periods: PeriodDto[], startDate: string) {
      return startPeriod(repository, userId, periods, startDate);
    },
    save(userId: string, periods: PeriodDto[], period: PeriodDto) {
      return savePeriod(repository, userId, periods, period);
    },
    remove(userId: string, periodId: string) {
      return deletePeriod(repository, userId, periodId);
    },
  };
}

export type PeriodUseCases = ReturnType<typeof createPeriodUseCases>;

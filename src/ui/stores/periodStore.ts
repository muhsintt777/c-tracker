import { create } from 'zustand';
import type { PeriodUseCases } from '@/app/cycle/periodUseCases';
import type { PeriodDto } from '@/app/cycle/types';

interface PeriodState {
  periods: PeriodDto[];
  loading: boolean;
  dataError: string | null;
  observe: (userId: string) => () => void;
  start: (userId: string, startDate: string) => Promise<void>;
  save: (userId: string, period: PeriodDto) => Promise<void>;
  remove: (userId: string, periodId: string) => Promise<void>;
}

let periodUseCases: PeriodUseCases | null = null;

export const usePeriodStore = create<PeriodState>((set, get) => ({
  periods: [],
  loading: true,
  dataError: null,
  observe(userId) {
    if (!periodUseCases)
      throw new Error('Period use cases are not initialized.');
    set({ loading: true });
    return periodUseCases.subscribe(
      userId,
      (periods) => set({ periods, dataError: null, loading: false }),
      (error) => set({ dataError: error.message, loading: false }),
    );
  },
  async start(userId, startDate) {
    if (!periodUseCases)
      throw new Error('Period use cases are not initialized.');
    await periodUseCases.start(userId, get().periods, startDate);
  },
  async save(userId, period) {
    if (!periodUseCases)
      throw new Error('Period use cases are not initialized.');
    await periodUseCases.save(userId, get().periods, period);
  },
  async remove(userId, periodId) {
    if (!periodUseCases)
      throw new Error('Period use cases are not initialized.');
    await periodUseCases.remove(userId, periodId);
  },
}));

export function initializePeriodStore(useCases: PeriodUseCases) {
  periodUseCases = useCases;
}

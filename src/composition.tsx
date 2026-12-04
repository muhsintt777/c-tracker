import { createPeriodUseCases } from '@/app/cycle/periodUseCases';
import { authService } from '@/infra/firebase/authService';
import { periodRepository } from '@/infra/firebase/periodRepository';
import { App as UiApp } from '@/ui/App';
import { initializeAuth } from '@/ui/stores/authStore';
import { initializePeriodStore } from '@/ui/stores/periodStore';

initializeAuth(authService);
initializePeriodStore(createPeriodUseCases(periodRepository));

export function App() {
  return <UiApp />;
}

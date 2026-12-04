import { authService } from '@/infra/firebase/authService';
import { periodRepository } from '@/infra/firebase/periodRepository';
import { App as UiApp } from '@/ui/App';
import { initializeAuth } from '@/ui/stores/authStore';
import { initializeServices } from '@/ui/stores/servicesStore';

initializeAuth(authService);
initializeServices(periodRepository);

export function App() {
  return <UiApp />;
}

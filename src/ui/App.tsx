import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './stores/authStore';

const Dashboard = lazy(() =>
  import('@/ui/features/dashboard/Dashboard').then((module) => ({
    default: module.Dashboard,
  })),
);
const LoginPage = lazy(() =>
  import('@/ui/features/auth/LoginPage').then((module) => ({
    default: module.LoginPage,
  })),
);

function RouteLoading() {
  return (
    <div className="app-loading" role="status">
      Loading…
    </div>
  );
}

// todo: split router
function AppRoutes() {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <div className="app-loading" role="status">
        Loading your cycle data…
      </div>
    );

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/" replace />
          ) : (
            <Suspense fallback={<RouteLoading />}>
              <LoginPage />
            </Suspense>
          )
        }
      />
      <Route
        path="/"
        element={
          user ? (
            <Suspense fallback={<RouteLoading />}>
              <Dashboard />
            </Suspense>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

// todo: congif eslint

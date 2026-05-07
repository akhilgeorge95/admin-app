import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Container, Theme } from './settings/types';
import { AdminDashboard } from './components/generated/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './contexts/AuthProvider';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { LoginScreen } from './components/screens/LoginScreen';
import { queryClient } from './api/queryClient';
// %IMPORT_STATEMENT

// Theme + container come from the magic-path generator's settings; the
// runtime theme class is set in src/main.tsx (pre-paint) and the toggle
// inside AdminDashboard owns runtime changes.
const _theme: Theme = 'dark';
const container: Container = 'none';
void _theme;

function App() {
  const dashboard =
    container === 'centered' ? (
      <div className="h-full w-full flex flex-col items-center justify-center">
        <AdminDashboard />
      </div>
    ) : (
      <AdminDashboard />
    );

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginScreen />} />
              <Route element={<ProtectedRoute />}>
                <Route path="*" element={dashboard} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
        {import.meta.env.DEV && <ReactQueryDevtools buttonPosition="bottom-left" />}
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

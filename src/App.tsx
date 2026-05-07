import { Container, Theme } from './settings/types';
import { AdminDashboard } from './components/generated/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
// %IMPORT_STATEMENT

// Theme + container come from the magic-path generator's settings; the
// runtime theme class is set in src/main.tsx (pre-paint) and the toggle
// inside AdminDashboard owns runtime changes.
const _theme: Theme = 'dark';
const container: Container = 'none';
void _theme;

function App() {
  if (container === 'centered') {
    return (
      <ErrorBoundary>
        <div className="h-full w-full flex flex-col items-center justify-center">
          <AdminDashboard />
        </div>
      </ErrorBoundary>
    );
  }
  return (
    <ErrorBoundary>
      <AdminDashboard />
    </ErrorBoundary>
  );
}

export default App;

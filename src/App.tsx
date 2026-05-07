import { Container, Theme } from './settings/types';
import { AdminDashboard } from './components/generated/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
// %IMPORT_STATEMENT

const theme: Theme = 'dark';
// only use 'centered' container for standalone components, never for full page apps or websites.
const container: Container = 'none';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  if (container === 'centered') {
    return (
      <ErrorBoundary>
        <div className="h-full w-full flex flex-col items-center justify-center">
          <AdminDashboard />
        </div>
      </ErrorBoundary>
    );
  } else {
    return (
      <ErrorBoundary>
        <AdminDashboard />
      </ErrorBoundary>
    );
  }
}

export default App;

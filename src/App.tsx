import { useMemo, useState } from 'react';
import { Container, Theme } from './settings/types';
import { PropertyManagementApp } from './components/generated/PropertyManagementApp';
import { AdminDashboard } from './components/generated/AdminDashboard';
import { MaintenanceTeamApp } from './components/generated/MaintenanceTeamApp';
// %IMPORT_STATEMENT

let theme: Theme = 'dark';
// only use 'centered' container for standalone components, never for full page apps or websites.
let container: Container = 'none';

type ViewMode = 'tenant' | 'admin' | 'maintenance';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('maintenance');

  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  const generatedComponent = useMemo(() => {
    if (viewMode === 'admin') return <AdminDashboard />;
    if (viewMode === 'maintenance') return <MaintenanceTeamApp />;
    return <PropertyManagementApp />;
  }, [viewMode]);

  const VIEWS: { key: ViewMode; label: string }[] = [
    { key: 'tenant', label: 'Tenant' },
    { key: 'admin', label: 'Admin' },
    { key: 'maintenance', label: 'Maint.' },
  ];

  const toggleButton = (
    <div style={{
      position: 'fixed', top: 12, left: '50%', transform: 'translateX(-50%)',
      zIndex: 9999, display: 'flex', alignItems: 'center',
      background: 'rgba(44,24,16,0.94)',
      backdropFilter: 'blur(14px)',
      borderRadius: '999px',
      padding: '3px',
      border: '1px solid rgba(201,168,76,0.35)',
      boxShadow: '0 2px 18px rgba(44,24,16,0.45), 0 0 0 1px rgba(180,100,40,0.18)',
      gap: 0,
    }}>
      {VIEWS.map(v => (
        <button
          key={v.key}
          onClick={() => setViewMode(v.key)}
          style={{
            background: viewMode === v.key
              ? 'linear-gradient(135deg, #C9A84C 0%, #B46428 55%, #9A4E1A 100%)'
              : 'transparent',
            color: viewMode === v.key ? '#FDF6E3' : 'rgba(201,168,76,0.85)',
            border: 'none',
            borderRadius: '999px',
            padding: '5px 15px',
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.09em',
            fontFamily: "'Jost', sans-serif",
            cursor: 'pointer',
            transition: 'background 0.25s, color 0.25s',
            textTransform: 'uppercase' as const,
            whiteSpace: 'nowrap' as const,
          }}
        >
          {v.label}
        </button>
      ))}
    </div>
  );

  if (container === 'centered') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center">
        {toggleButton}
        {generatedComponent}
      </div>
    );
  } else {
    return (
      <div style={{ position: 'relative' }}>
        {toggleButton}
        {generatedComponent}
      </div>
    );
  }
}

export default App;
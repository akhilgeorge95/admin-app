import { StrictMode } from 'react';
import { MotionGlobalConfig } from 'framer-motion';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/theme.css';
import App from './App.tsx';

// Skip animations for editable mode or when explicitly requested
const urlParams = new URLSearchParams(window.location.search);
const shouldSkipAnimations = urlParams.get('shouldSkipAnimations') === 'true';
const isEditableMode = urlParams.get('mode') === 'editable';
if (shouldSkipAnimations || isEditableMode) {
  MotionGlobalConfig.skipAnimations = true;
}

// Pre-paint theme hydration to avoid a flash of the wrong theme.
// The authoritative toggle lives in the app; this only restores the user's
// last choice. Default is dark when no preference has been recorded.
try {
  const stored = localStorage.getItem('theme');
  if (stored === 'light') {
    document.documentElement.classList.remove('dark');
  } else {
    document.documentElement.classList.add('dark');
  }
} catch {
  document.documentElement.classList.add('dark');
}

// Broken-image fallback: swap broken <img> sources for a generic SVG placeholder.
document.addEventListener(
  'error',
  function (e) {
    if (e.target instanceof HTMLImageElement) {
      const img = e.target;
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = 'true';
        const fallbackSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='3' rx='2' ry='2'/%3E%3Ccircle cx='9' cy='9' r='2'/%3E%3Cpath d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/%3E%3C/svg%3E`;
        img.src = fallbackSvg;
        img.classList.add('broken-image-fallback');
        if (!img.alt || img.alt.trim() === '') {
          img.alt = 'Image not available';
        }
      }
    }
  },
  true
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

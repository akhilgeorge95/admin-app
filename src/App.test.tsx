import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import { DEMO_TOKEN, TOKEN_STORAGE_KEY } from './data/auth';

describe('App (authenticated)', () => {
  beforeEach(() => {
    localStorage.setItem(TOKEN_STORAGE_KEY, DEMO_TOKEN);
    window.history.replaceState({}, '', '/');
  });
  afterEach(() => {
    localStorage.clear();
  });

  it('renders the dashboard chrome when a valid token is present', () => {
    render(<App />);
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument();
  });
});

describe('App (unauthenticated)', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it('redirects to the login screen when no token is present', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Sign In' })).toBeInTheDocument();
  });
});

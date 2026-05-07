import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { goldGrad, SERIF, SANS } from '../../lib/tokens';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LocationFromState {
  from?: { pathname: string; search?: string; hash?: string };
}

export function LoginScreen() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromState = (location.state ?? {}) as LocationFromState;
  const fromPath = fromState.from
    ? `${fromState.from.pathname}${fromState.from.search ?? ''}${fromState.from.hash ?? ''}`
    : '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={fromPath} replace />;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!EMAIL_RE.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length === 0) {
      setError('Password is required.');
      return;
    }
    setSubmitting(true);
    try {
      const ok = await login(email, password);
      if (!ok) {
        setError('Invalid credentials.');
      } else {
        navigate(fromPath, { replace: true });
      }
    } catch {
      setError('Could not reach the server.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-6"
      style={{ background: 'var(--c-bg)', fontFamily: SANS, transition: 'background 0.4s' }}
    >
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm rounded-3xl p-7 flex flex-col gap-4"
        style={{
          background: 'var(--c-card)',
          border: '1px solid var(--c-border)',
          boxShadow: 'var(--c-card-shadow)',
        }}
      >
        <div className="flex flex-col items-center gap-3 mb-2">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: goldGrad, color: '#FAF7F2' }}
          >
            <Building2 size={22} />
          </div>
          <h1
            className="text-2xl font-semibold"
            style={{ fontFamily: SERIF, color: 'var(--c-espresso)', letterSpacing: '0.02em' }}
          >
            Sign In
          </h1>
          <p className="text-xs text-center" style={{ color: 'var(--c-sienna)' }}>
            Property Administration Portal
          </p>
        </div>

        <label className="flex flex-col gap-1.5">
          <span
            className="text-[11px] font-semibold tracking-wide uppercase"
            style={{ color: 'var(--c-sienna)' }}
          >
            Email
          </span>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={e => setEmail(e.target.value)}
            disabled={submitting}
            className="rounded-xl px-3.5 py-2.5 text-sm outline-none"
            style={{
              background: 'var(--c-bg)',
              color: 'var(--c-espresso)',
              border: '1px solid var(--c-border)',
              fontFamily: SANS,
            }}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span
            className="text-[11px] font-semibold tracking-wide uppercase"
            style={{ color: 'var(--c-sienna)' }}
          >
            Password
          </span>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            disabled={submitting}
            className="rounded-xl px-3.5 py-2.5 text-sm outline-none"
            style={{
              background: 'var(--c-bg)',
              color: 'var(--c-espresso)',
              border: '1px solid var(--c-border)',
              fontFamily: SANS,
            }}
          />
        </label>

        {error && (
          <p
            role="alert"
            className="text-xs px-3 py-2 rounded-lg"
            style={{
              background: 'var(--c-rose-bg)',
              color: 'var(--c-rose-text)',
              border: '1px solid var(--c-rose-border)',
            }}
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl py-3 mt-1 text-sm font-semibold transition-all active:scale-[0.97] disabled:opacity-60"
          style={{
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS,
            letterSpacing: '0.04em',
          }}
        >
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>

        {import.meta.env.DEV && (
          <p
            className="text-[11px] text-center mt-1"
            style={{ color: 'var(--c-sienna)', opacity: 0.85 }}
          >
            Demo: admin@admin.com / admin
          </p>
        )}
      </motion.form>
    </div>
  );
}

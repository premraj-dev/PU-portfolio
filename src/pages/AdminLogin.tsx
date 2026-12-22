import { useState, FormEvent, CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError('Incorrect email or password.');
      return;
    }

    navigate('/admin/dashboard');
  }

  return (
    <main style={styles.wrapper}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h1 id="main-content" tabIndex={-1} style={styles.heading}>Admin login</h1>
        <p style={styles.subheading}>Sign in to manage your portfolio projects.</p>

        <label style={styles.label} htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label} htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        {error && <p style={styles.error} role="alert">{error}</p>}

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}

const styles: { [key: string]: CSSProperties } = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgb(var(--color-bg))',
    padding: '1rem',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    background: 'rgb(var(--color-card))',
    border: '1px solid rgb(var(--color-border) / 0.12)',
    borderRadius: 'var(--radius-card)',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
  },
  heading: { color: 'rgb(var(--color-ink))', fontSize: '1.4rem', margin: 0 },
  subheading: { color: 'rgb(var(--color-ink-secondary))', fontSize: '0.9rem', marginTop: 4, marginBottom: '1.5rem' },
  label: { color: 'rgb(var(--color-ink-secondary))', fontSize: '0.85rem', marginBottom: 6, marginTop: '1rem' },
  input: {
    background: 'rgb(var(--color-bg-50))',
    border: '1px solid rgb(var(--color-control-border))',
    borderRadius: 'var(--radius-control)',
    padding: '0.6rem 0.75rem',
    color: 'rgb(var(--color-ink))',
    fontSize: '0.95rem',
  },
  error: { color: 'rgb(var(--color-danger))', fontSize: '0.85rem', marginTop: '0.75rem' },
  button: {
    marginTop: '1.5rem',
    background: 'rgb(var(--color-accent))',
    color: 'rgb(var(--color-on-accent))',
    border: 'none',
    borderRadius: 'var(--radius-control)',
    padding: '0.7rem',
    fontWeight: 600,
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
};
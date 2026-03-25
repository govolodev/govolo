'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAdmin } from '@/components/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = String(formData.get('username') || '');
    const password = String(formData.get('password') || '');

    setLoading(true);
    setError('');
    try {
      const tokens = await loginAdmin(username, password);
      localStorage.setItem('govolo_access_token', tokens.access);
      localStorage.setItem('govolo_refresh_token', tokens.refresh);
      router.push('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section reveal" style={{ maxWidth: 520, margin: '30px auto 60px' }}>
      <h1>Admin Login</h1>
      <p>Use your Django admin (staff) account credentials.</p>
      <form className="form" onSubmit={onSubmit}>
        <input name="username" required placeholder="Username" />
        <input name="password" type="password" required placeholder="Password" />
        <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        {error ? <p style={{ color: '#a31621' }}>{error}</p> : null}
      </form>
    </section>
  );
}

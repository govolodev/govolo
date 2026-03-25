'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { getAdminEnquiries, getDestinations, getPackages, getTestimonials } from '@/components/api';
import { Enquiry } from '@/components/types';

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [stats, setStats] = useState({ packages: 0, destinations: 0, testimonials: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('govolo_access_token');
    if (!token) {
      window.location.href = '/admin/login';
      return;
    }

    async function loadDashboard() {
      setLoading(true);
      setError('');
      try {
        const [allEnquiries, allPackages, allDestinations, allTestimonials] = await Promise.all([
          getAdminEnquiries(token),
          getPackages(),
          getDestinations(),
          getTestimonials(),
        ]);
        setEnquiries(allEnquiries);
        setStats({
          packages: allPackages.length,
          destinations: allDestinations.length,
          testimonials: allTestimonials.length,
        });
      } catch {
        setError('Session expired or unauthorized. Please login again.');
        localStorage.removeItem('govolo_access_token');
        localStorage.removeItem('govolo_refresh_token');
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const latestEnquiries = useMemo(() => enquiries.slice(0, 10), [enquiries]);

  function handleLogout() {
    localStorage.removeItem('govolo_access_token');
    localStorage.removeItem('govolo_refresh_token');
    window.location.href = '/admin/login';
  }

  if (loading) {
    return <section className="section"><h1>Loading admin dashboard...</h1></section>;
  }

  if (error) {
    return (
      <section className="section">
        <h1>Admin Dashboard</h1>
        <p>{error}</p>
        <Link className="cta" href="/admin/login">Go to Login</Link>
      </section>
    );
  }

  return (
    <section className="section reveal">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <h1>Admin Dashboard</h1>
        <button className="cta" onClick={handleLogout} style={{ border: 0, cursor: 'pointer' }}>Logout</button>
      </div>

      <div className="grid" style={{ marginBottom: 20 }}>
        <article className="card"><div className="card-content"><h3>{stats.packages}</h3><p>Packages</p></div></article>
        <article className="card"><div className="card-content"><h3>{stats.destinations}</h3><p>Destinations</p></div></article>
        <article className="card"><div className="card-content"><h3>{stats.testimonials}</h3><p>Testimonials</p></div></article>
      </div>

      <h2>Latest Enquiries</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0,1fr))' }}>
        {latestEnquiries.map((item) => (
          <article className="card" key={item.id}>
            <div className="card-content">
              <h3>{item.full_name}</h3>
              <p>{item.email} | {item.phone}</p>
              <p>{item.message}</p>
              <p><small>{new Date(item.created_at).toLocaleString()}</small></p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

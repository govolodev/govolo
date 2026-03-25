'use client';

import { FormEvent, useState } from 'react';
import { sendEnquiry } from './api';

export default function EnquiryForm({ packageSlug }: { packageSlug?: string }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string>('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setLoading(true);
    setStatus('');
    try {
      await sendEnquiry({
        full_name: String(formData.get('full_name') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        message: String(formData.get('message') || ''),
        package_slug: packageSlug
      });
      setStatus('Your enquiry has been submitted. We will contact you soon.');
      form.reset();
    } catch {
      setStatus('Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h3 style={{ marginTop: 0, color: '#0c2d57' }}>Quick Enquiry</h3>
      <input required name="full_name" placeholder="Full name" />
      <input required name="email" type="email" placeholder="Email" />
      <input required name="phone" placeholder="Phone number" />
      <textarea required name="message" rows={4} placeholder="Tell us your travel plan" />
      <button disabled={loading} type="submit">{loading ? 'Submitting...' : 'Submit Enquiry'}</button>
      {status ? <p style={{ marginBottom: 0 }}>{status}</p> : null}
    </form>
  );
}

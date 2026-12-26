'use client';

import { useId, useState } from 'react';
import { CheckCircle2, Loader2, Send, XCircle } from 'lucide-react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ compact = false }) {
  const baseId = useId();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (status.type) setStatus({ type: null, message: '' });
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please add your name.';
    if (!formData.email.trim()) next.email = 'Please add your email.';
    else if (!EMAIL_RE.test(formData.email.trim())) next.email = 'That email doesn’t look right.';
    if (!formData.message.trim()) next.message = 'Tell me a little about your project.';
    else if (formData.message.trim().length < 10) next.message = 'Add a bit more detail (10+ characters).';
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`${baseId}-${firstField}`)?.focus();
      return;
    }

    setIsLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Failed to send message');
      setStatus({
        type: 'success',
        message: 'Message sent. I’ll get back to you within a day or two.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Email me directly instead.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Contact form">
      <div className={`grid gap-5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={`${baseId}-name`} className="eyebrow !text-[10px] block mb-2">
            Name
          </label>
          <input
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            className="field"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${baseId}-name-error` : undefined}
            required
          />
          {errors.name && (
            <p id={`${baseId}-name-error`} className="mt-1.5 text-xs text-[#ff9b84]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${baseId}-email`} className="eyebrow !text-[10px] block mb-2">
            Email
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            className="field"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${baseId}-email-error` : undefined}
            required
          />
          {errors.email && (
            <p id={`${baseId}-email-error`} className="mt-1.5 text-xs text-[#ff9b84]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${baseId}-message`} className="eyebrow !text-[10px] block mb-2">
          Message
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={compact ? 4 : 6}
          value={formData.message}
          onChange={handleChange}
          className="field resize-none"
          placeholder="What are you building?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
          required
        />
        {errors.message && (
          <p id={`${baseId}-message-error`} className="mt-1.5 text-xs text-[#ff9b84]">
            {errors.message}
          </p>
        )}
      </div>

      {status.type && (
        <div
          role={status.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`flex items-start gap-3 border p-4 text-sm ${
            status.type === 'success'
              ? 'border-accent/50 bg-accent/10 text-ink'
              : 'border-[#ff7a5c]/60 bg-[#ff7a5c]/10 text-ink'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 text-accent" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 text-[#ff9b84]" />
          )}
          <p>{status.message}</p>
        </div>
      )}

      <button type="submit" disabled={isLoading} className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}

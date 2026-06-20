import { forwardRef, useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import type { EnquiryFormData, EnquiryFormErrors, SubmitStatus } from '../types';

const initialForm: EnquiryFormData = { name: '', email: '', phone: '' };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/; // 10-digit Indian mobile number

function validate(form: EnquiryFormData): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!form.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!form.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!PHONE_REGEX.test(form.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  return errors;
}

const RegistrationForm = forwardRef<HTMLDivElement>((_props, ref) => {
  const [form, setForm] = useState<EnquiryFormData>(initialForm);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const handleChange = (field: keyof EnquiryFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('loading');
    setServerMessage('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || '/api';
      const res = await fetch(`${apiBase}/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      setServerMessage(data?.message || 'Thank you! We will contact you shortly.');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setServerMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    }
  };

  return (
    <section ref={ref} id="register" className="bg-midnight py-16 text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Limited seats per batch
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            Reserve your child's spot
          </h2>
          <p className="mt-3 max-w-md text-sm text-paper/65 sm:text-base">
            Fill in your details and our team will reach out with payment and
            onboarding instructions before the batch starts on 15 July 2026.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-paper/10 bg-midnight-light/60 p-6 sm:p-8"
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="font-mono text-xs uppercase tracking-wide text-paper/60">
                Parent / Child Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="e.g. Aarav Sharma"
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full rounded-lg border border-paper/15 bg-paper/5 px-4 py-2.5 text-sm text-paper placeholder:text-paper/30 outline-none focus:border-cyan"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-amber">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="font-mono text-xs uppercase tracking-wide text-paper/60">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className="mt-1.5 w-full rounded-lg border border-paper/15 bg-paper/5 px-4 py-2.5 text-sm text-paper placeholder:text-paper/30 outline-none focus:border-cyan"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-amber">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="font-mono text-xs uppercase tracking-wide text-paper/60">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange('phone')}
                placeholder="98765 43210"
                aria-invalid={Boolean(errors.phone)}
                className="mt-1.5 w-full rounded-lg border border-paper/15 bg-paper/5 px-4 py-2.5 text-sm text-paper placeholder:text-paper/30 outline-none focus:border-cyan"
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-amber">{errors.phone}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3 font-display text-sm font-semibold text-midnight transition hover:bg-amber/90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
            {status === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
          </button>

          {status === 'success' && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-cyan/10 p-3 text-sm text-cyan">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>{serverMessage}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>{serverMessage}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
});

RegistrationForm.displayName = 'RegistrationForm';

export default RegistrationForm;

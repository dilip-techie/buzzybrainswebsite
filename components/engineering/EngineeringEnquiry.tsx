'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().regex(/^\+?[0-9][0-9\s-]{6,17}$/, 'Enter a phone number with country code'),
  country: z.string().min(1, 'Select a country'),
  university: z.string().min(2, 'Enter your university or college'),
  year: z.string().min(1, 'Select your year'),
  subject: z.string().min(1, 'Select a subject'),
});

type FormValues = z.infer<typeof schema>;

const COUNTRIES = ['India', 'United Arab Emirates', 'Singapore', 'Australia', 'United Kingdom', 'United States', 'Canada', 'Other'];
const YEARS = ['1st year', '2nd year', '3rd year', '4th year', 'Other'];
const SUBJECT_GROUPS = [
  { label: 'Core Subjects', subjects: ['Engineering Maths', 'Engineering Physics', 'Engineering Chemistry'] },
  { label: 'Computer Science', subjects: ['Python programming', 'AI & machine learning'] },
  { label: 'Mechanical Engineering', subjects: ['Mechanics & strength of materials', 'Thermodynamics & fluids'] },
];

/** Enquiry form for college students (the olympiad LeadForm only handles school grades
 * and Indian mobile numbers). Opens WhatsApp with the details filled in. */
export default function EngineeringEnquiry({ defaultCountry = '' }: { defaultCountry?: string } = {}) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { country: defaultCountry } });

  const onSubmit = (data: FormValues) => {
    const message = [
      'Hello! I would like to take the free engineering diagnostic.',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Country: ${data.country}`,
      `University: ${data.university}`,
      `Year: ${data.year}`,
      `Subject: ${data.subject}`,
    ].join('\n');
    window.open(`https://wa.me/918983604478?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    reset();
  };

  return (
    <section id="eng-enquiry" className="oly-section">
      <div className="oly-container">
        <div className="grid overflow-hidden rounded-oly-4xl border border-oly-line shadow-oly-card-lg lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-gradient-to-br from-oly-brand-600 to-oly-brand-900 p-9 text-white sm:p-12">
            <div>
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em]">
                Free Diagnostic
              </span>
              <h2 className="mt-6 text-balance text-[30px] font-extrabold leading-tight sm:text-[36px]">
                Find your gaps before your next exam.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">
                Tell us your university, year and subject. We will get in touch to set up your free diagnostic at a time that suits you.
              </p>
            </div>
            <ul className="mt-10 space-y-3.5">
              {['No cost, no obligation', 'Matched to your own syllabus', 'A clear study plan afterwards'].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14px] font-medium text-white/85">
                  <CheckCircle2 size={17} className="shrink-0 text-oly-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-9 sm:p-12">
            {submitted ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-oly-success/10 text-oly-success">
                  <CheckCircle2 size={30} />
                </div>
                <h3 className="mt-5 text-[19px] font-bold text-oly-ink">One more step</h3>
                <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-oly-ink/60">
                  We have opened WhatsApp with your details. Send the message and we will get back to you.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-[13.5px] font-bold text-oly-brand-500 hover:underline">
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
                <Field label="Your Name" error={errors.name?.message}>
                  <input {...register('name')} className="oly-field-input" autoComplete="name" />
                </Field>
                <Field label="Email Address" error={errors.email?.message}>
                  <input {...register('email')} type="email" className="oly-field-input" autoComplete="email" />
                </Field>
                <Field label="Phone (with country code)" error={errors.phone?.message}>
                  <input {...register('phone')} className="oly-field-input" inputMode="tel" autoComplete="tel" placeholder="+971 5x xxx xxxx" />
                </Field>
                <Field label="Country" error={errors.country?.message}>
                  <select {...register('country')} className="oly-field-input">
                    <option value="" disabled>Select country</option>
                    {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="University or College" error={errors.university?.message}>
                  <input {...register('university')} className="oly-field-input" autoComplete="organization" />
                </Field>
                <Field label="Year of Study" error={errors.year?.message}>
                  <select {...register('year')} className="oly-field-input" defaultValue="">
                    <option value="" disabled>Select year</option>
                    {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Subject" error={errors.subject?.message}>
                    <select {...register('subject')} className="oly-field-input" defaultValue="">
                      <option value="" disabled>Select a subject</option>
                      {SUBJECT_GROUPS.map((g) => (
                        <optgroup key={g.label} label={g.label}>
                          {g.subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                        </optgroup>
                      ))}
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </Field>
                </div>
                <button type="submit" disabled={isSubmitting} className="oly-btn-primary mt-2 w-full sm:col-span-2">
                  Book Your Free Diagnostic <Send size={16} />
                </button>
                <p className="text-center text-[12px] text-oly-ink/40 sm:col-span-2">
                  By submitting, you agree to be contacted by BuzzyBrains Academy about this program.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-bold text-oly-ink/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[12px] font-medium text-red-500">{error}</span>}
    </label>
  );
}

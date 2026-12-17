'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { SocialLinks } from '@/components/atoms/SocialLinks';

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY: FormData = { name: '', email: '', subject: '', message: '' };

const accent = 'var(--accent,#c8452b)';

const inputClass =
  'peer w-full rounded-[10px] border border-[#ddd5d1] bg-white px-4 pb-2 pt-[22px] text-[0.95rem] text-neutral-700 transition focus:border-[#c8452b] focus:outline-none focus:ring-[3px] focus:ring-[#c8452b]/15';

const labelClass =
  'pointer-events-none absolute left-4 top-4 text-[0.95rem] text-[#a09792] transition-all peer-focus:top-1.5 peer-focus:text-[0.7rem] peer-focus:text-[#c8452b] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[0.7rem] peer-[:not(:placeholder-shown)]:text-[#c8452b]';

function InfoItem({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className='mb-5 flex items-start gap-4'>
      <div className='grid h-11 w-11 flex-none place-items-center rounded-xl bg-[#fbeeea] text-[#c8452b]'>
        {icon}
      </div>
      <div className='text-[0.95rem] leading-relaxed text-[#6b5f5b]'>
        <small className='mb-0.5 block text-[0.7rem] uppercase tracking-widest text-[#a09792]'>
          {label}
        </small>
        {children}
      </div>
    </div>
  );
}

const svgProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        'service_tgx67qu',
        'template_xod9wy8',
        formData,
        'KSaor8lYZJ_yANDtt',
      );
      setFormData(EMPTY);
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id='CONTACT' className='mx-auto max-w-6xl px-5 py-[72px]'>
      {/* Heading */}
      <div className='mb-12 text-center'>
        <h2 className='text-[2.2rem] font-semibold text-neutral-500'>
          Contact Me
        </h2>
        <div className='mx-auto my-2.5 flex w-fit'>
          <span className='h-[3px] w-[30px]' style={{ background: accent }} />
          <span className='h-[3px] w-[30px] bg-neutral-400' />
        </div>
        <p className='mx-auto max-w-[46ch] text-[0.95rem] leading-relaxed text-[#6b5f5b]'>
          Have a project in mind or just want to say hi? Send me a message and
          I&apos;ll get back to you soon.
        </p>
      </div>

      <div className='grid gap-8 lg:grid-cols-12'>
        {/* Info card */}
        <aside className='rounded border border-[#e8e2df]  p-8  lg:col-span-5'>
          <h3 className='mb-6 text-lg font-semibold text-neutral-600'>
            Get in touch
          </h3>

          <InfoItem
            label='Phone'
            icon={
              <svg {...svgProps}>
                <path d='M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z' />
              </svg>
            }>
            <a
              href='tel:+919846932069'
              className='block text-inherit no-underline hover:text-[#c8452b] hover:no-underline'>
              +91 98469 32069
            </a>

            <a
              href='tel:+918304802069'
              className='block text-inherit no-underline hover:text-[#c8452b] hover:no-underline'>
              +91 83048 02069
            </a>
          </InfoItem>

          <InfoItem
            label='Email'
            icon={
              <svg {...svgProps}>
                <rect x='2' y='4' width='20' height='16' rx='2' />
                <path d='m22 7-10 6L2 7' />
              </svg>
            }>
            <a
              href='mailto:aswinsudhakaran98@gmail.com'
              className='break-all hover:text-[#c8452b] text-inherit no-underline'>
              aswinsudhakaran98@gmail.com
            </a>
          </InfoItem>

          <InfoItem
            label='Location'
            icon={
              <svg {...svgProps}>
                <path d='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z' />
                <circle cx='12' cy='10' r='3' />
              </svg>
            }>
            Vadakara, Kozhikode
            <br />
            Kerala, India
          </InfoItem>

          <div className='mt-7 border-t border-[#e8e2df] pt-6'>
            <small className='mb-3 block text-[0.7rem] uppercase tracking-widest text-[#a09792]'>
              Follow me
            </small>

            <SocialLinks className='media-icons' variant='contact' />
          </div>
        </aside>

        {/* Form card */}
        <div className='rounded bg-white p-8 lg:col-span-7'>
          <h3 className='mb-6 text-lg font-semibold text-neutral-600'>
            Send a message
          </h3>

          <form onSubmit={handleSubmit}>
            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='relative'>
                <input
                  id='name'
                  name='name'
                  type='text'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=' '
                  required
                  className={inputClass}
                />
                <label htmlFor='name' className={labelClass}>
                  Your Name
                </label>
              </div>

              <div className='relative'>
                <input
                  id='email'
                  name='email'
                  type='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=' '
                  required
                  className={inputClass}
                />
                <label htmlFor='email' className={labelClass}>
                  Your Email
                </label>
              </div>
            </div>

            <div className='relative mt-4'>
              <input
                id='subject'
                name='subject'
                type='text'
                value={formData.subject}
                onChange={handleChange}
                placeholder=' '
                className={inputClass}
              />
              <label htmlFor='subject' className={labelClass}>
                Subject
              </label>
            </div>

            <div className='relative mt-4'>
              <textarea
                id='message'
                name='message'
                value={formData.message}
                onChange={handleChange}
                placeholder=' '
                required
                className={`${inputClass} min-h-[140px] resize-y`}
              />
              <label htmlFor='message' className={labelClass}>
                Your Message
              </label>
            </div>
            <div className='text-center'>
              <button
                type='submit'
                disabled={status === 'sending'}
                className='mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border-0 bg-[#c8452b] px-8 py-3.5 font-semibold text-white shadow-none outline-none transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </div>

            <p
              role='status'
              aria-live='polite'
              className='mt-4 min-h-5 text-sm text-center'>
              {status === 'success' && (
                <span className='text-green-700'>
                  Message sent successfully!
                </span>
              )}
              {status === 'error' && (
                <span className='text-red-600'>
                  Failed to send message. Please try again.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

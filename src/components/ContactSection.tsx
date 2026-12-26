import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FiArrowRight, FiCheck, FiCopy } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';

interface ContactFormData {
  fullName: string;
  email: string;
  message: string;
}

const inputClass =
  'w-full px-3.5 py-3 bg-surface border border-hairline rounded-[4px] text-ink placeholder:text-ink-muted/70 text-sm focus:outline-none focus:border-accent transition-colors duration-150';

const ContactSection = () => {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      templateId === 'YOUR_TEMPLATE_ID' ||
      publicKey === 'YOUR_PUBLIC_KEY'
    ) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);
      setSubmitStatus('success');
      setFormData({ fullName: '', email: '', message: '' });
      window.setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Email error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left copy + direct email */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Let&apos;s Talk
            </h2>
            <p className="text-sm md:text-base text-ink-muted leading-relaxed max-w-[44ch]">
              Open to 2027 SWE and Data Engineering opportunities, collaborations,
              or talking through an interesting bug.
            </p>

            <div className="pt-4 border-t border-hairline space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Direct Email
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="font-mono text-sm text-ink hover:text-accent transition-colors break-all"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-ink transition-colors cursor-pointer active:scale-[0.97]"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-3 h-3 text-signal" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3 h-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 border border-hairline bg-surface rounded-[4px] p-6 md:p-8">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="What should I call you?"
                    required
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Where can I reply?"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What's on your mind?"
                  required
                  rows={5}
                  className={`${inputClass} resize-y min-h-[140px]`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-accent text-accent-ink text-sm font-medium hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!isSubmitting && <FiArrowRight className="w-4 h-4" aria-hidden="true" />}
                </button>

                {submitStatus === 'success' && (
                  <p className="font-mono text-xs text-signal">
                    Message sent. I&apos;ll reply soon.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="font-mono text-xs text-accent">
                    Could not send. Email me directly instead.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

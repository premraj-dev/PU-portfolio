import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

const CONTACT_EMAIL = 'thepremraj01@gmail.com';
const isEmailConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

type ContactNotice = {
  type: 'success' | 'fallback' | 'error';
  message: string;
};

function createMailtoHref(name: string, email: string, subject: string, message: string) {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const shouldReduceMotion = useReducedMotion();
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<ContactNotice | null>(null);
  const [fallbackHref, setFallbackHref] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const getValue = (field: string) => {
      const value = formData.get(field);
      return typeof value === 'string' ? value.trim() : '';
    };

    setNotice(null);
    setFallbackHref('');

    if (getValue('website')) {
      setNotice({
        type: 'error',
        message: 'This submission could not be verified. Please contact me by email.',
      });
      return;
    }

    const name = getValue('name');
    const email = getValue('email');
    const subject = getValue('subject');
    const message = getValue('message');

    if (!name || !email || !subject || !message) {
      setNotice({
        type: 'error',
        message: 'Please complete every field before sending.',
      });
      return;
    }

    const mailtoHref = createMailtoHref(name, email, subject, message);

    if (!isEmailConfigured) {
      setFallbackHref(mailtoHref);
      setNotice({
        type: 'fallback',
        message:
          'Online form delivery is not configured here. Your message has not been sent; continue in your email app.',
      });
      return;
    }

    setSending(true);

    try {
      const response = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      );

      if (response.status < 200 || response.status >= 300) {
        throw new Error(`EmailJS returned status ${response.status}`);
      }

      setNotice({
        type: 'success',
        message: 'Message sent successfully. Thank you for getting in touch.',
      });
      form.reset();
    } catch (error) {
      console.error('EmailJS send failed:', error);
      setFallbackHref(mailtoHref);
      setNotice({
        type: 'fallback',
        message:
          'The online form could not send your message. It has not been sent; use the prefilled email action instead.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-space scroll-mt-24 border-t border-border/10"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-gutter">
        <motion.div
          ref={ref}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' }}
        >
          <div className="mb-10 max-w-3xl md:mb-12">
            <p className="mb-4 font-mono text-xs font-medium tracking-[0.18em] text-accent">
              06 / LET&apos;S CONNECT
            </p>
            <h2 id="contact-heading" className="section-header type-heading-1 mb-5 text-primary">
              Let&apos;s build something.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
              Interested in artificial intelligence, software engineering and industrial automation
              opportunities. Let&apos;s connect and discuss meaningful engineering projects.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="flex flex-col items-start">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group mb-6 flex w-full max-w-lg items-center gap-4 rounded-card border border-border/10 bg-card p-5 shadow-card transition-colors duration-fast hover:border-accent/30"
              >
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-control border border-accent/20 bg-accent/10 text-accent"
                >
                  <Mail size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-secondary">Professional email</span>
                  <span className="mt-1 block break-all font-medium text-primary">{CONTACT_EMAIL}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-muted transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/premraj-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={17} aria-hidden="true" />
                  GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/premraj-umap-028035375"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Linkedin size={17} aria-hidden="true" />
                  LinkedIn
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a
                  href="/premraj_umap_resume.pdf"
                  download="Premraj_Umap_Resume.pdf"
                  className="btn btn-ghost"
                >
                  <Download size={17} aria-hidden="true" />
                  Download resume
                </a>
              </div>
            </div>

            <div className="rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-7">
              <div className="mb-6">
                <h3 className="font-heading text-lg font-semibold text-primary">Send a message</h3>
                <p className="mt-1 text-sm leading-relaxed text-secondary">
                  Share a little about what you&apos;d like to build or discuss.
                </p>
              </div>

              {!isEmailConfigured && (
                <p
                  className="mb-5 rounded-control border border-border/10 bg-surface px-4 py-3 text-sm text-secondary"
                  role="status"
                >
                  Online sending is unavailable in this environment. Submitting prepares an email
                  for you to review and send.
                </p>
              )}

              <form
                id="contact-form"
                onSubmit={handleSubmit}
                onChange={() => {
                  setNotice(null);
                  setFallbackHref('');
                }}
                className="space-y-5"
                aria-busy={sending}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      minLength={2}
                      maxLength={100}
                      required
                      className="input-base"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      className="input-base"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="field-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={160}
                    required
                    className="input-base"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    minLength={10}
                    maxLength={4000}
                    required
                    className="input-base min-h-36 resize-y"
                    placeholder="Write your message..."
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="flex flex-col items-start gap-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn btn-primary min-h-12 px-5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {sending ? 'Sending...' : isEmailConfigured ? 'Send message' : 'Prepare email'}
                    <Send size={16} aria-hidden="true" />
                  </button>

                  {notice && (
                    <div
                      className={`w-full rounded-control border px-4 py-3 text-sm ${
                        notice.type === 'success'
                          ? 'border-success/20 bg-success/10 text-success'
                          : notice.type === 'error'
                            ? 'border-danger/20 bg-danger/10 text-danger'
                            : 'border-border/10 bg-surface text-secondary'
                      }`}
                      role={notice.type === 'error' ? 'alert' : 'status'}
                      aria-live={notice.type === 'error' ? 'assertive' : 'polite'}
                    >
                      <p className="flex items-start gap-2">
                        {notice.type === 'success' && (
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{notice.message}</span>
                      </p>
                      {fallbackHref && (
                        <a
                          href={fallbackHref}
                          className="mt-3 inline-flex items-center gap-1 font-medium underline underline-offset-4"
                        >
                          Open prefilled email
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Code2,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  User,
} from 'lucide-react';
import ContactPortal from '../three/ContactPortal';
import { portfolioData } from '../data/portfolioData';

const isPlaceholder = (val) => !val || val.startsWith('[ADD ');

export default function Contact() {
  const { contact } = portfolioData;

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');

  const emailConfig = useMemo(() => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL || '/api/contact';

    const hasEmailJS = Boolean(serviceId && templateId && publicKey);
    const partialEmailJS = Boolean(serviceId && (!templateId || !publicKey));
    const hasFormspree = Boolean(formspreeEndpoint);

    return {
      serviceId,
      templateId,
      publicKey,
      formspreeEndpoint,
      contactApiUrl,
      hasEmailJS,
      partialEmailJS,
      hasFormspree,
    };
  }, []);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback('');

    if (!validate()) return;

    setStatus('loading');

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    try {
      if (emailConfig.hasEmailJS) {
        await emailjs.send(
          emailConfig.serviceId,
          emailConfig.templateId,
          {
            name: payload.name,
            email: payload.email,
            from_name: payload.name,
            from_email: payload.email,
            reply_to: payload.email,
            subject: payload.subject,
            message: payload.message,
            to_name: contact.name,
            to_email: contact.email,
          },
          { publicKey: emailConfig.publicKey }
        );
      } else if (emailConfig.hasFormspree) {
        const res = await fetch(emailConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...payload,
            _replyto: payload.email,
            _subject: `[Portfolio] ${payload.subject}`,
          }),
        });
        if (!res.ok) {
          throw new Error('Formspree rejected the submission.');
        }
      } else {
        // Deliver via Node/Express or Vercel /api/contact backend
        const apiRes = await fetch(emailConfig.contactApiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const apiData = await apiRes.json().catch(() => null);
        if (!apiRes.ok || !apiData?.ok) {
          if (emailConfig.partialEmailJS) {
            const missing = [];
            if (!emailConfig.templateId) missing.push('VITE_EMAILJS_TEMPLATE_ID');
            if (!emailConfig.publicKey) missing.push('VITE_EMAILJS_PUBLIC_KEY');
            throw new Error(
              `EmailJS Service ID (${emailConfig.serviceId}) is saved, but ${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} still missing in .env.`
            );
          }
          throw new Error(
            apiData?.error ||
              'Email service credentials are not set in .env yet (EmailJS, Formspree, or Gmail SMTP App Password).'
          );
        }
      }

      setStatus('success');
      setFeedback('Message delivered successfully. Thank you for reaching out!');
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.text ||
          err?.message ||
          'Failed to deliver message. Please verify your email service configuration.'
      );
    }
  };

  const contactItems = [
    {
      label: 'Name',
      value: contact.name,
      icon: User,
      href: null,
    },
    {
      label: 'Email',
      value: contact.email,
      icon: Mail,
      href: isPlaceholder(contact.email) ? null : `mailto:${contact.email}`,
    },
    {
      label: 'Phone',
      value: contact.phone,
      icon: Phone,
      href: isPlaceholder(contact.phone) ? null : `tel:${contact.phone}`,
    },
    {
      label: 'Location',
      value: contact.location,
      icon: MapPin,
      href: null,
    },
    {
      label: 'LinkedIn',
      value: contact.linkedin,
      icon: Linkedin,
      href: isPlaceholder(contact.linkedin) ? null : contact.linkedin,
    },
    {
      label: 'GitHub',
      value: contact.github,
      icon: Github,
      href: isPlaceholder(contact.github) ? null : contact.github,
    },
    {
      label: 'LeetCode',
      value: contact.leetcode,
      icon: Code2,
      href: isPlaceholder(contact.leetcode) ? null : contact.leetcode,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505]/70 overflow-hidden"
    >
      <div className="absolute -bottom-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#FF2638]/12 blur-[140px] pointer-events-none" />
      <div className="absolute top-12 right-1/4 w-[420px] h-[420px] rounded-full bg-[#1769FF]/12 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl space-y-12 relative z-10">
        {/* Heading */}
        <div data-section-heading className="space-y-2">
          <span className="font-mono text-xs tracking-[0.28em] text-[#FF2638] uppercase">
            08 · Contact
          </span>
          <h2 className="font-display text-4xl sm:text-6xl tracking-wide text-white uppercase">
            {contact.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: 3D Portal + Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <ContactPortal />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const placeholder = isPlaceholder(item.value);
                const content = (
                  <div className="flex items-center gap-3.5 glass-panel px-4 py-3.5 rounded-2xl border-white/10 hover:border-[#1769FF]/50 transition-colors">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                      <Icon className="w-4 h-4 text-[#00D9FF]" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-[0.2em] text-softgrey uppercase">
                        {item.label}
                      </div>
                      <div
                        className={`text-sm truncate ${
                          placeholder ? 'font-mono text-[#FF2638]/90' : 'text-white font-medium'
                        }`}
                      >
                        {item.value}
                      </div>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Right: Functional Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel neon-border-dual p-6 sm:p-8 lg:p-10 rounded-3xl space-y-5"
            >
              <div className="pb-2 border-b border-white/10">
                <h3 className="font-heading text-2xl font-bold text-white">Send a Message</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="font-mono text-xs text-softgrey uppercase">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#00D9FF] focus:outline-none text-sm text-white placeholder:text-white/30"
                  />
                  {errors.name && <p className="text-xs text-[#FF2638]">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs text-softgrey uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#00D9FF] focus:outline-none text-sm text-white placeholder:text-white/30"
                  />
                  {errors.email && <p className="text-xs text-[#FF2638]">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-xs text-softgrey uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Collaboration, Opportunity, or Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#00D9FF] focus:outline-none text-sm text-white placeholder:text-white/30"
                />
                {errors.subject && <p className="text-xs text-[#FF2638]">{errors.subject}</p>}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs text-softgrey uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#00D9FF] focus:outline-none text-sm text-white placeholder:text-white/30 resize-y"
                />
                {errors.message && <p className="text-xs text-[#FF2638]">{errors.message}</p>}
              </div>

              {/* Status Feedback */}
              {status === 'success' && feedback && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/40 text-sm text-white">
                  <CheckCircle2 className="w-5 h-5 text-[#00D9FF] shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && feedback && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FF2638]/12 border border-[#FF2638]/45 text-sm text-white">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-[#FF2638] shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                  {!isPlaceholder(contact.email) && (
                    <a
                      href={`mailto:${contact.email}?subject=${encodeURIComponent(
                        form.subject || 'Portfolio Inquiry'
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                      )}`}
                      className="shrink-0 inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 font-mono text-xs text-white transition-colors"
                    >
                      Send via Email App
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#FF2638] to-[#1769FF] font-heading text-sm font-semibold tracking-wide text-white shadow-[0_0_30px_rgba(255,38,56,0.3)] hover:shadow-[0_0_40px_rgba(23,105,255,0.5)] transition-all disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

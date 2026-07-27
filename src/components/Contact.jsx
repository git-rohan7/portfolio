import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiSend } from 'react-icons/fi';
import { EMAILJS_CONFIG, SOCIALS, PROFILE } from '../constants';
import SectionTitle from './SectionTitle';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: PROFILE.email,
        },
        EMAILJS_CONFIG.publicKey
      );
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <SectionTitle
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to internships, research collaborations, and interesting engineering problems."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-8"
        >
          <p className="max-w-md text-base leading-relaxed text-ink-muted">
            Whether it&apos;s a project idea, a research question, or a role you think I&apos;d be
            a good fit for — my inbox is open. I typically reply within a couple of days.
          </p>

          <div className="flex flex-wrap gap-4">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="card flex items-center gap-2 px-4 py-2.5 text-sm text-ink-muted hover:text-ink"
              >
                <Icon size={16} /> {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="card flex flex-col gap-4 p-6 sm:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-widest text-ink-faint">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-ink
                placeholder:text-ink-faint focus:border-accent/50 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-widest text-ink-faint">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-ink
                placeholder:text-ink-faint focus:border-accent/50 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-widest text-ink-faint">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me a bit about what you have in mind..."
              className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-ink
                placeholder:text-ink-faint focus:border-accent/50 focus:outline-none"
            />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary mt-2 w-full sm:w-fit">
            <FiSend size={16} />
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-sm text-accent">Thanks — your message is on its way.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-400">
              Something went wrong. Please email me directly at {PROFILE.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';

export function Contact() {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <Section id="contact">
      <SectionHeading
        index={contact.index}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      <div className="contact__grid">
        <GlassCard className="contact__info-card">
          <h3 className="contact__info-title font-display">Direct Channels</h3>
          <p className="contact__info-text">
            Use the placeholder email or social links below—easily customizable in{' '}
            <code className="font-mono">portfolioData.js</code>.
          </p>

          <div className="contact__email-row">
            <a href={`mailto:${contact.email}`} className="contact__email-link">
              <Mail size={16} />
              <span>{contact.email}</span>
            </a>
            <button
              type="button"
              className="contact__copy-btn font-mono"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="contact__socials">
            {contact.socials.map((social) => (
              <a key={social.label} href={social.href} className="contact__social-pill font-mono">
                {social.label}
              </a>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="contact__form-card">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label font-mono">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your name"
                className="contact__input"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label font-mono">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="you@example.com"
                className="contact__input"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label font-mono">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Tell me about your project..."
                className="contact__input contact__textarea"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>

            <div className="contact__submit-row">
              <Button type="submit" variant="primary">
                <span>Send Message</span>
                <Send size={15} />
              </Button>
              {submitted && (
                <span className="contact__feedback font-mono">
                  Message recorded (placeholder form).
                </span>
              )}
            </div>
          </form>
        </GlassCard>
      </div>
    </Section>
  );
}

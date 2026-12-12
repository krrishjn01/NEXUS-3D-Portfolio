import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPanel() {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (trimmedName.length < 2) {
      setStatus({ state: 'error', message: 'Please enter your name (at least 2 characters).' });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus({ state: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    if (trimmedMessage.length < 5) {
      setStatus({ state: 'error', message: 'Please enter a message (at least 5 characters).' });
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus({
        state: 'unconfigured',
        message:
          'EmailJS credentials are not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file, or email directly.',
      });
      return;
    }

    setStatus({ state: 'loading', message: 'Transmitting signal...' });

    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          time: new Date().toLocaleString(),
        },
        { publicKey }
      );

      if (response.status !== 200) {
        throw new Error('Unexpected EmailJS response status');
      }

      setStatus({
        state: 'success',
        message: 'Signal received! Your message has been sent successfully.',
      });
      setFormState({ name: '', email: '', message: '' });
    } catch (error) {
      const errorStatus = error?.status;
      const errorText = error?.text || error?.message || 'Unknown error';

      if (import.meta.env.DEV) {
        console.error('[EmailJS Error]', {
          status: errorStatus,
          text: errorText,
          error,
        });
      }

      setStatus({
        state: 'error',
        message: import.meta.env.DEV
          ? `Transmission failed (${errorStatus ?? 'network'}): ${errorText}`
          : 'Transmission failed. Please try again or use the direct email link.',
      });
    }
  };

  return (
    <div className="contact-hud-grid">
      <GlassCard className="contact-hud-card">
        <span className="world-hud__waypoint-index font-mono">
          {contact.index} // SIGNAL BEACON
        </span>
        <h2 className="world-hud__waypoint-title font-display">{contact.title}</h2>
        <p className="contact__info-text">{contact.subtitle}</p>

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
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>

        <div className="contact__socials">
          {contact.socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__social-pill font-mono"
            >
              <span>{social.label}</span>
              <ExternalLink size={12} />
            </a>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="contact-hud-card">
        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="contact__field">
            <label htmlFor="nexus-name" className="contact__label font-mono">
              Name
            </label>
            <input
              id="nexus-name"
              type="text"
              required
              placeholder="Your name"
              className="contact__input"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
          </div>

          <div className="contact__field">
            <label htmlFor="nexus-email" className="contact__label font-mono">
              Email
            </label>
            <input
              id="nexus-email"
              type="email"
              required
              placeholder="you@example.com"
              className="contact__input"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            />
          </div>

          <div className="contact__field">
            <label htmlFor="nexus-message" className="contact__label font-mono">
              Message
            </label>
            <textarea
              id="nexus-message"
              rows={3}
              required
              placeholder="Write your message..."
              className="contact__input contact__textarea"
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            />
          </div>

          <div className="contact__submit-row">
            <Button
              type="submit"
              variant="primary"
              disabled={status.state === 'loading'}
            >
              {status.state === 'loading' ? (
                <>
                  <Loader2 size={15} className="spin-icon" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={15} />
                </>
              )}
            </Button>
          </div>

          {status.state !== 'idle' && (
            <div
              className={`contact-status contact-status--${status.state}`}
              role="status"
            >
              {status.state === 'success' ? (
                <CheckCircle2 size={15} />
              ) : (
                <AlertCircle size={15} />
              )}
              <span>{status.message}</span>
            </div>
          )}
        </form>
      </GlassCard>
    </div>
  );
}

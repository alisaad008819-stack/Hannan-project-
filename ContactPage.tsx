import { FormEvent, useEffect, useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';

interface ContactPageProps {
  preselectedService: string;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [service, setService] = useState(preselectedService);
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success' | 'info'; text: string } | null>(null);

  useEffect(() => {
    if (preselectedService) setService(preselectedService);
  }, [preselectedService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!name.trim() || !emailOk || !service.trim() || message.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Please provide your name, a valid email address, a selected service, and a brief project description (at least 10 characters).',
      });
      return;
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
    if (!endpoint) {
      setFeedback({
        type: 'info',
        text: `Thank you, ${name.trim()}. Your ${service} inquiry passed validation locally. Set VITE_FORM_ENDPOINT in your .env file to submit live inquiries to your inbox or backend.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, organization, service, timeline, message }),
      });
      if (!response.ok) throw new Error('Submission failed');
      setFeedback({ type: 'success', text: `Thank you, ${name.trim()}. Your project inquiry has been submitted.` });
      setName('');
      setEmail('');
      setOrganization('');
      setService('');
      setTimeline('');
      setMessage('');
    } catch {
      setFeedback({
        type: 'error',
        text: 'We could not send your inquiry right now. Please try again or reach out using your configured direct contact method.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="max-w-3xl mb-14">
        <p className="text-[11px] tracking-[0.28em] uppercase text-brass">Project Inquiry</p>
        <h1 className="font-serif text-4xl sm:text-6xl mt-3 leading-tight">Let&rsquo;s start a conversation.</h1>
        <p className="mt-4 text-stone text-base font-light leading-relaxed">
          Tell us about your project, timeline, and goals. We work with businesses, entrepreneurs, creators, and organizations from Islamabad and worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 bg-charcoal border hairline p-7 sm:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="c-name" className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                  Full Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-obsidian border hairline px-4 py-3.5 text-sm text-ivory placeholder:text-stone/50 focus:outline-none focus:border-brass transition-colors"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                  Email Address *
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-obsidian border hairline px-4 py-3.5 text-sm text-ivory placeholder:text-stone/50 focus:outline-none focus:border-brass transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="c-org" className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                  Brand / Organization
                </label>
                <input
                  id="c-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Optional"
                  className="w-full bg-obsidian border hairline px-4 py-3.5 text-sm text-ivory placeholder:text-stone/50 focus:outline-none focus:border-brass transition-colors"
                />
              </div>
              <div>
                <label htmlFor="c-service" className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                  Service Needed *
                </label>
                <select
                  id="c-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-obsidian border hairline px-4 py-3.5 text-sm text-ivory focus:outline-none focus:border-brass transition-colors"
                >
                  <option value="">Select a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s.num} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="c-timeline" className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                Desired Timeline
              </label>
              <input
                id="c-timeline"
                type="text"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                placeholder="e.g., Next 30 days, Q1 launch, flexible"
                className="w-full bg-obsidian border hairline px-4 py-3.5 text-sm text-ivory placeholder:text-stone/50 focus:outline-none focus:border-brass transition-colors"
              />
            </div>

            <div>
              <label htmlFor="c-message" className="block text-[11px] tracking-[0.2em] uppercase text-stone mb-2">
                Project Brief *
              </label>
              <textarea
                id="c-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your idea, deliverables, target audience, or reference links..."
                className="w-full bg-obsidian border hairline px-4 py-3.5 text-sm text-ivory placeholder:text-stone/50 focus:outline-none focus:border-brass transition-colors resize-y"
              />
            </div>

            {feedback && (
              <div
                className={`text-sm p-4 border ${
                  feedback.type === 'error'
                    ? 'border-red-400/40 bg-red-950/30 text-red-200'
                    : 'hairline-brass bg-brass/10 text-ivory'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-9 py-4 bg-brass text-obsidian text-xs font-medium tracking-[0.22em] uppercase hover:bg-brass-light disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
            >
              {submitting ? 'Sending...' : 'Send Project Inquiry'}
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="border hairline bg-charcoal p-7 space-y-6">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-brass mb-2">Studio Location</p>
              <p className="text-base text-ivory flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brass mt-1 shrink-0" />
                <span>{BRAND.location}</span>
              </p>
            </div>
            <div className="pt-5 border-t hairline">
              <p className="text-[11px] tracking-[0.24em] uppercase text-brass mb-2">Direct Contact</p>
              <ul className="space-y-3 text-sm text-stone">
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brass shrink-0" />
                  {BRAND.emailHref ? (
                    <a href={BRAND.emailHref} className="hover:text-ivory transition-colors">{BRAND.email}</a>
                  ) : (
                    <span>{BRAND.email}</span>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brass shrink-0" />
                  {BRAND.phoneHref ? (
                    <a href={BRAND.phoneHref} className="hover:text-ivory transition-colors">{BRAND.phone}</a>
                  ) : (
                    <span>{BRAND.phone}</span>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-brass shrink-0" />
                  {BRAND.whatsappHref ? (
                    <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-ivory transition-colors">
                      {BRAND.whatsapp}
                    </a>
                  ) : (
                    <span>{BRAND.whatsapp}</span>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-brass shrink-0" />
                  <span>{BRAND.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border hairline bg-charcoal p-7">
            <p className="text-[11px] tracking-[0.24em] uppercase text-brass mb-3">Quick Directions</p>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 border hairline text-ivory text-xs tracking-[0.2em] uppercase hover:border-brass hover:text-brass transition-colors inline-flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View I-14, Islamabad on Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

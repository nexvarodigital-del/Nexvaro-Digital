import { useState, type FormEvent } from 'react';
import {
  MapPin,
  MessageCircle,
  Mail,
  Instagram,
  CheckCircle2,
  AlertCircle,
  Copy,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/catalog';
import { buildWhatsAppUrl, formatContactMessage } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [formattedMsg, setFormattedMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your message or project details.');
      return;
    }

    setFormattedMsg(
      formatContactMessage({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
      })
    );
  };

  const handleCopy = async () => {
    if (!formattedMsg) return;
    try {
      await navigator.clipboard.writeText(formattedMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2.5 text-sm bg-[#080B12]/90 border border-white/15 rounded-lg text-white placeholder:text-[#AAB4C5]/45 focus:outline-none focus:ring-2 focus:ring-[#087BFF] focus:border-[#00D9FF] transition-colors';

  return (
    <section
      id="contact"
      className="relative bg-[#080B12] dark-grid-pattern border-b border-white/5 py-18 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[12%] w-[460px] h-[360px] rounded-full bg-[#087BFF]/14 blur-3xl animate-orb-b"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Business Contact Details */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#00D9FF] mb-2">Contact Information</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Get in Touch
              </h2>
              <p className="mt-3 text-[#AAB4C5] text-base leading-relaxed">
                Reach {BRAND.displayName} directly for graphic designing quotes, printing
                specifications, bulk business cards, flex measurements, and custom jobs.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              <div className="py-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#00D9FF] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#AAB4C5]">Business &amp; Location</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{BRAND.name}</p>
                  <p className="text-sm text-[#AAB4C5]">
                    {BRAND.designer} · {BRAND.location}
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to request information.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#00D9FF] group-hover:bg-[#087BFF] group-hover:text-white group-hover:border-[#00D9FF] transition-all flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#AAB4C5]">WhatsApp</p>
                  <p className="text-sm tabular-nums font-semibold text-white group-hover:text-[#00D9FF] transition-colors mt-0.5">
                    {BRAND.whatsappDisplay}
                  </p>
                  <p className="text-xs text-[#AAB4C5]/80">Tap to start a direct chat</p>
                </div>
              </a>

              <a href={`mailto:${BRAND.email}`} className="py-4 flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#00D9FF] group-hover:bg-[#087BFF] group-hover:text-white group-hover:border-[#00D9FF] transition-all flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#AAB4C5]">Email</p>
                  <p className="text-sm font-semibold text-white group-hover:text-[#00D9FF] transition-colors mt-0.5 break-all">
                    {BRAND.email}
                  </p>
                </div>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/30 text-[#00D9FF] group-hover:bg-[#087BFF] group-hover:text-white group-hover:border-[#00D9FF] transition-all flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#AAB4C5]">Instagram</p>
                  <p className="text-sm font-semibold text-white group-hover:text-[#00D9FF] transition-colors mt-0.5">
                    {BRAND.instagramHandle}
                  </p>
                </div>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Validated Dark Glass Contact Inquiry Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="glass-card rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-white">Send an Inquiry</h3>
              <p className="text-sm text-[#AAB4C5] mt-1 mb-6">
                Fill in your details and message below to prepare a direct WhatsApp inquiry.
              </p>

              {!formattedMsg ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ct-name" className="block text-sm font-medium text-white mb-1.5">
                        Full Name <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="ct-phone" className="block text-sm font-medium text-white mb-1.5">
                        Phone / WhatsApp <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="ct-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0300-1234567"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ct-email" className="block text-sm font-medium text-white mb-1.5">
                        Email Address{' '}
                        <span className="text-[#AAB4C5]/70 font-normal">(optional)</span>
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="ct-subject" className="block text-sm font-medium text-white mb-1.5">
                        Subject
                      </label>
                      <select
                        id="ct-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={inputCls}
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Graphic Designing Inquiry">Graphic Designing Inquiry</option>
                        <option value="Printing Order Inquiry">Printing Order Inquiry</option>
                        <option value="Custom Size / Material Question">
                          Custom Size / Material Question
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ct-message" className="block text-sm font-medium text-white mb-1.5">
                      Message <span className="text-[#00D9FF]">*</span>
                    </label>
                    <textarea
                      id="ct-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what design or printing work you need..."
                      className={`${inputCls} resize-y`}
                    />
                  </div>

                  {error && (
                    <div
                      className="p-3 rounded-lg bg-red-500/10 border border-red-400/35 text-sm text-red-300 flex items-start gap-2"
                      role="alert"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white btn-glow rounded-lg cursor-pointer min-h-[48px]"
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry via WhatsApp
                  </button>
                </form>
              ) : (
                <div className="space-y-5 animate-fade-in-up">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#087BFF]/15 border border-[#00D9FF]/35">
                    <CheckCircle2 className="w-5 h-5 text-[#00D9FF] shrink-0 mt-0.5" />
                    <div className="text-sm text-white">
                      <p className="font-semibold">Message Prepared</p>
                      <p className="text-[#AAB4C5] mt-1">
                        Open WhatsApp below to send your inquiry directly to {BRAND.whatsappDisplay}.
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#080B12] border border-white/10 text-xs sm:text-sm text-[#E2E8F0] whitespace-pre-wrap leading-relaxed">
                    {formattedMsg}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(formattedMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white btn-glow rounded-lg min-h-[46px]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Open WhatsApp Chat
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold btn-dark-glass rounded-lg cursor-pointer min-h-[46px]"
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copied' : 'Copy Text'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFormattedMsg(null)}
                    className="text-sm font-medium text-[#AAB4C5] hover:text-[#00D9FF] cursor-pointer transition-colors"
                  >
                    Edit Message
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

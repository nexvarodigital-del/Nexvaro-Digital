import { MessageCircle, Mail, Instagram, MapPin } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function AboutDesigner() {
  const designerWhatsApp = buildWhatsAppUrl(
    `Hello ${BRAND.designer}, I would like to discuss a design or printing project with ${BRAND.name}.`
  );

  return (
    <section
      id="about"
      className="relative bg-[#0D1424] dark-section-grid border-b border-white/5 py-20 sm:py-26 overflow-hidden"
    >
      {/* Subtle ambient electric blue aura behind designer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[18%] -translate-y-1/2 w-[500px] h-[360px] rounded-full bg-gradient-to-r from-[#087BFF]/18 via-[#00D9FF]/12 to-transparent blur-3xl animate-orb-a"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Signature Block */}
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-medium text-[#00D9FF] mb-5">About the Designer</p>

            {/* Azan Rajpoot in stylish Playfair Display italic serif */}
            <h2 className="font-signature italic font-semibold tracking-tight text-white text-[clamp(2.75rem,5.4vw,4.5rem)] leading-[1.06] drop-shadow-[0_0_24px_rgba(8,123,255,0.22)]">
              {BRAND.designer}
            </h2>

            {/* Graphic Designer cleanly underneath in modern sans */}
            <p className="mt-2.5 font-display text-lg sm:text-xl font-medium tracking-wide text-[#00D9FF]">
              {BRAND.designerTitle}
            </p>

            <div
              className="w-20 h-[2px] bg-gradient-to-r from-[#087BFF] via-[#00D9FF] to-transparent my-7"
              aria-hidden="true"
            />

            <p className="font-display text-xl sm:text-2xl font-medium text-white/95 leading-snug max-w-xl">
              &ldquo;{BRAND.designerStatement}&rdquo;
            </p>

            <p className="mt-5 text-sm sm:text-base text-[#AAB4C5] leading-relaxed max-w-[58ch]">
              {BRAND.displayName} is the business brand behind our Graphic Designing and Printing
              Solutions in {BRAND.location}, and {BRAND.designer} is the graphic designer leading
              every artwork layout and print specification personally—so your files move smoothly
              from concept to finished commercial print.
            </p>
          </Reveal>

          {/* Right Animated Gradient-Border Brand Card */}
          <Reveal delayMs={120} className="lg:col-span-6">
            <div className="gradient-border-frame shadow-[0_24px_60px_-20px_rgba(8,123,255,0.38)]">
              <div className="bg-[#080B12]/96 rounded-[13px] p-7 sm:p-9 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <p className="text-xs font-medium text-[#AAB4C5]">Business Brand</p>
                    <p className="font-display text-2xl font-bold text-white mt-0.5">
                      {BRAND.name}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-medium text-[#AAB4C5]">Core Focus</p>
                    <p className="text-sm font-medium text-[#00D9FF] mt-0.5">
                      Graphic Designing &amp; Printing
                    </p>
                  </div>
                </div>

                <dl className="grid sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <dt className="text-[#AAB4C5] text-xs mb-1">Location</dt>
                    <dd className="flex items-center gap-2 text-white font-medium">
                      <MapPin className="w-4 h-4 text-[#00D9FF] shrink-0" />
                      {BRAND.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#AAB4C5] text-xs mb-1">WhatsApp</dt>
                    <dd className="tabular-nums text-white font-medium">
                      {BRAND.whatsappDisplay}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#AAB4C5] text-xs mb-1">Email</dt>
                    <dd className="text-white font-medium break-all">{BRAND.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[#AAB4C5] text-xs mb-1">Instagram</dt>
                    <dd className="text-white font-medium">{BRAND.instagramHandle}</dd>
                  </div>
                </dl>

                <div className="pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href={designerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white btn-glow rounded-lg min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium btn-dark-glass rounded-lg min-h-[44px]"
                  >
                    <Mail className="w-4 h-4 text-[#00D9FF]" />
                    Email
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium btn-dark-glass rounded-lg min-h-[44px]"
                  >
                    <Instagram className="w-4 h-4 text-[#00D9FF]" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

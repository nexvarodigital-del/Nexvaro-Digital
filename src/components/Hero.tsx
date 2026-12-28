import { ArrowRight, MessageCircle, Layers, PenTool } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface HeroProps {
  onRequestQuote: () => void;
}

export default function Hero({ onRequestQuote }: HeroProps) {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to inquire about your Graphic Designing and Printing Solutions.`
  );

  return (
    <section
      id="home"
      className="relative bg-[#080B12] dark-grid-pattern border-b border-white/5 overflow-hidden"
    >
      {/* Moving ambient blue & cyan background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] w-[520px] h-[520px] rounded-full bg-gradient-to-br from-[#087BFF]/28 via-[#00D9FF]/14 to-transparent blur-3xl animate-orb-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] left-[-60px] w-[460px] h-[460px] rounded-full bg-gradient-to-tr from-[#087BFF]/18 via-[#00D9FF]/10 to-transparent blur-3xl animate-orb-b"
      />

      {/* Subtle floating geometric print accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 right-[44%] w-3 h-3 border border-[#00D9FF]/40 rotate-45 animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-20 left-[46%] w-2.5 h-2.5 bg-[#087BFF]/45 rounded-xs animate-float-slow"
        style={{ animationDelay: '1.8s' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="animate-hero-reveal text-sm font-medium text-[#00D9FF] mb-4 tracking-wide">
              {BRAND.name} <span className="text-white/25 mx-2" aria-hidden="true">·</span>{' '}
              <span className="text-[#AAB4C5]">{BRAND.location}</span>
            </p>

            <h1 className="animate-hero-reveal hero-delay-1 font-display font-bold tracking-tight text-white text-[clamp(2.35rem,4.6vw,4.1rem)] leading-[1.06] max-w-2xl">
              Complete{' '}
              <span className="bg-gradient-to-r from-[#3DA1FF] via-[#00D9FF] to-[#5CE6FF] bg-clip-text text-transparent">
                Designing &amp; Printing
              </span>{' '}
              Solutions
            </h1>

            <p className="animate-hero-reveal hero-delay-2 mt-6 text-base sm:text-lg text-[#AAB4C5] leading-relaxed max-w-[58ch]">
              Focused exclusively on commercial{' '}
              <span className="text-white font-medium">Graphic Designing</span> and precision{' '}
              <span className="text-white font-medium">Printing Solutions</span>. From logos,
              social media graphics, and packaging layouts to business cards, flex/panaflex,
              flyers, brochures, bill books, and stickers—ordered directly via WhatsApp.
            </p>

            {/* Animated Primary & Secondary CTAs */}
            <div className="animate-hero-reveal hero-delay-3 mt-9 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white btn-glow rounded-lg cursor-pointer whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12]"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold btn-dark-glass rounded-lg whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12]"
              >
                <MessageCircle className="w-4 h-4 text-[#00D9FF]" />
                WhatsApp
              </a>
            </div>

            {/* Clean Category Jump Links */}
            <div className="animate-hero-reveal hero-delay-4 mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 pt-6 border-t border-white/10 w-full max-w-xl">
              <a
                href="#graphic-design"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-[#00D9FF] transition-colors whitespace-nowrap min-h-[40px]"
              >
                <PenTool className="w-4 h-4 text-[#087BFF] group-hover:text-[#00D9FF] transition-colors" />
                Explore Graphic Designing
              </a>

              <a
                href="#printing"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-[#00D9FF] transition-colors whitespace-nowrap min-h-[40px]"
              >
                <Layers className="w-4 h-4 text-[#00D9FF]" />
                Explore Printing Solutions
              </a>
            </div>
          </div>

          {/* Right Column: Official Logo Stage with Animated Gradient Border */}
          <div className="lg:col-span-5 animate-hero-reveal hero-delay-2">
            <div className="gradient-border-frame shadow-[0_24px_70px_-20px_rgba(8,123,255,0.38)] animate-float-slow">
              <div className="relative bg-[#0D1424]/95 rounded-[13px] p-6 sm:p-8 overflow-hidden">
                {/* Inner corner light reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[200px] bg-gradient-to-b from-[#00D9FF]/16 to-transparent blur-2xl"
                />

                {/* Print crop-mark corners */}
                <div aria-hidden="true" className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#00D9FF]/50" />
                <div aria-hidden="true" className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#00D9FF]/50" />
                <div aria-hidden="true" className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-[#00D9FF]/50" />
                <div aria-hidden="true" className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#00D9FF]/50" />

                {/* Official Logo Display on subtle radial illuminated stage */}
                <div className="relative flex flex-col items-center justify-center py-8 px-4 rounded-xl bg-[radial-gradient(ellipse_at_center,rgba(8,123,255,0.18)_0%,rgba(8,11,18,0.55)_72%)] border border-white/6">
                  <img
                    src={BRAND.logoSrc}
                    alt="Nexvaro Digital Official Emblem"
                    className="w-full max-w-[300px] h-auto object-contain logo-halo-strong"
                  />
                </div>

                {/* Color System Swatch Strip & Real Catalog Specs */}
                <div className="relative mt-6 pt-5 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs text-[#AAB4C5] mb-3">
                    <span>Color Standard</span>
                    <span className="tabular-nums text-white font-medium">
                      CMYK · Print-Ready PDF
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mb-5" aria-hidden="true">
                    <div className="h-1.5 rounded-xs bg-[#00D9FF] shadow-[0_0_10px_rgba(0,217,255,0.55)]" />
                    <div className="h-1.5 rounded-xs bg-[#087BFF] shadow-[0_0_10px_rgba(8,123,255,0.55)]" />
                    <div className="h-1.5 rounded-xs bg-[#1E3A70]" />
                    <div className="h-1.5 rounded-xs bg-white/30" />
                  </div>

                  <dl className="space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                      <dt className="text-[#AAB4C5]">Graphic Designing</dt>
                      <dd className="tabular-nums font-semibold text-white">17 Services</dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                      <dt className="text-[#AAB4C5]">Printing Solutions</dt>
                      <dd className="tabular-nums font-semibold text-white">12 Products</dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                      <dt className="text-[#AAB4C5]">Business Card Spec</dt>
                      <dd className="tabular-nums font-semibold text-[#00D9FF]">
                        3.5 × 2 in · 300–600 GSM
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#AAB4C5]">Lead Designer</dt>
                      <dd className="font-signature italic text-lg text-white leading-none">
                        {BRAND.designer}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

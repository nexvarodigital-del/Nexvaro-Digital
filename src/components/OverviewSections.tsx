import {
  ArrowRight,
  PenTool,
  Printer,
  Ruler,
  FileCheck2,
  MessageSquareText,
  Layers,
} from 'lucide-react';
import Reveal from './Reveal';

export default function OverviewSections() {
  return (
    <>
      {/* Main Two Business Categories */}
      <section className="relative bg-[#0D1424] dark-section-grid border-b border-white/5 py-18 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[220px] bg-gradient-to-b from-[#087BFF]/10 to-transparent blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#00D9FF] mb-2">Our Core Divisions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Two Focused Business Divisions
            </h2>
            <p className="mt-3 text-[#AAB4C5] text-base leading-relaxed">
              Every service at Nexvaro Digital belongs strictly to Graphic Designing or Printing
              Solutions—ensuring complete technical accuracy from initial artwork to finished stock.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {/* Division 01: Graphic Designing */}
            <Reveal delayMs={60} className="flex">
              <div className="glass-card rounded-xl p-7 sm:p-9 flex flex-col justify-between w-full group hover:-translate-y-1">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#087BFF]/15 border border-[#087BFF]/35 text-[#00D9FF] flex items-center justify-center mb-6 transition-transform duration-200 group-hover:scale-105">
                    <PenTool className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-medium text-[#00D9FF] mb-1.5">Division 01</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Graphic Designing
                  </h3>
                  <p className="mt-3 text-[#AAB4C5] text-sm sm:text-base leading-relaxed">
                    Clean, purpose-built designs for social media posts, Instagram graphics, YouTube
                    thumbnails, 2D and 3D logos, business cards, flyers, brochures, menus, product
                    labels, packaging, banners, and brand identity systems.
                  </p>
                  <p className="mt-5 text-xs text-[#AAB4C5]/80">
                    Social Media Graphics <span className="text-white/25 mx-1" aria-hidden="true">·</span> 2D &amp; 3D Logos <span className="text-white/25 mx-1" aria-hidden="true">·</span> Print Layouts <span className="text-white/25 mx-1" aria-hidden="true">·</span> Packaging
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-white/10">
                  <a
                    href="#graphic-design"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] hover:text-white transition-colors"
                  >
                    Browse 17 Design Services
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Division 02: Printing Solutions */}
            <Reveal delayMs={140} className="flex">
              <div className="gradient-border-frame w-full">
                <div className="bg-[#080B12]/95 rounded-[13px] p-7 sm:p-9 flex flex-col justify-between h-full group">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/12 border border-[#00D9FF]/35 text-[#00D9FF] flex items-center justify-center mb-6 transition-transform duration-200 group-hover:scale-105">
                      <Printer className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-medium text-[#00D9FF] mb-1.5">Division 02</p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      Printing Solutions
                    </h3>
                    <p className="mt-3 text-[#AAB4C5] text-sm sm:text-base leading-relaxed">
                      Commercial printing with exact paper grades, flex materials, and GSM options.
                      Business cards, flex/panaflex, banners, bill books, flyers, brochures,
                      stickers, labels, posters, paper bags, packaging boxes, and custom jobs.
                    </p>
                    <p className="mt-5 text-xs text-[#AAB4C5]/80">
                      Business Cards (300–600 GSM) <span className="text-white/25 mx-1" aria-hidden="true">·</span> 7 Flex Grades <span className="text-white/25 mx-1" aria-hidden="true">·</span> Vinyl &amp; Paper Stock
                    </p>
                  </div>
                  <div className="mt-8 pt-5 border-t border-white/10">
                    <a
                      href="#printing"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] hover:text-white transition-colors"
                    >
                      Configure 12 Printing Products
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us & How It Works */}
      <section className="relative bg-[#080B12] border-b border-white/5 py-18 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-[-100px] w-[420px] h-[420px] rounded-full bg-[#087BFF]/12 blur-3xl animate-orb-b"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Why Choose Us */}
          <div>
            <Reveal className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-[#00D9FF] mb-2">Precision &amp; Clarity</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Why Choose Nexvaro Digital
              </h2>
              <p className="mt-3 text-[#AAB4C5] text-base leading-relaxed">
                Straightforward specification handling and clear print standards designed to
                eliminate guesswork before your job goes to press.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Layers,
                  title: 'Exact Material & GSM Specs',
                  desc: 'Every business card, flex sheet, sticker, and paper product lists exact material categories and corresponding GSM thickness upfront.',
                },
                {
                  icon: Ruler,
                  title: 'Custom Size Accuracy',
                  desc: 'Enter exact widths, heights, and units in feet, inches, cm, or mm for flex, banners, flyers, labels, bags, and packaging boxes.',
                },
                {
                  icon: FileCheck2,
                  title: 'Print-Ready File Standards',
                  desc: 'Attach PDF, JPG, or PNG artwork and references directly with your inquiry so dimensions and bleed alignment are checked promptly.',
                },
                {
                  icon: MessageSquareText,
                  title: 'Direct WhatsApp Ordering',
                  desc: 'Review your complete order summary before sending formatted specifications directly to our designer on WhatsApp for confirmation and quote.',
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delayMs={i * 70}>
                    <div className="glass-card rounded-xl p-6 h-full hover:-translate-y-1">
                      <div className="w-10 h-10 rounded-lg bg-[#087BFF]/14 border border-[#087BFF]/25 text-[#00D9FF] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#AAB4C5] leading-relaxed">{item.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* How It Works */}
          <Reveal>
            <div className="glass-card rounded-2xl p-7 sm:p-10">
              <div className="max-w-2xl mb-9">
                <p className="text-sm font-medium text-[#00D9FF] mb-1.5">Simple Process</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  How It Works
                </h2>
                <p className="mt-2 text-[#AAB4C5] text-sm sm:text-base">
                  Four straightforward steps from specification to confirmed order.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    step: '01',
                    title: 'Choose Service or Product',
                    desc: 'Pick any of our 17 graphic design services or 12 commercial printing products.',
                  },
                  {
                    step: '02',
                    title: 'Select Specs & Artwork',
                    desc: 'Configure material, GSM, size, sides, finishing, quantity, and attach your PDF, JPG, or PNG file.',
                  },
                  {
                    step: '03',
                    title: 'Review Order Summary',
                    desc: 'Verify every technical detail and customer field in the live summary panel before sending.',
                  },
                  {
                    step: '04',
                    title: 'Submit via WhatsApp',
                    desc: 'Launch WhatsApp with your formatted order details directly to 0311-6262420 for quote confirmation.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex flex-col border-t border-white/10 pt-5">
                    <span className="text-sm font-semibold text-[#00D9FF] tabular-nums mb-2">
                      {item.step}.
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-[#AAB4C5] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

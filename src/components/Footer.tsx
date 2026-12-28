import { Instagram, Mail, MessageCircle, MapPin } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080B12] border-t border-white/10">
      <div className="bg-[#0D1424]/75 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div className="space-y-4">
              <a
                href="#home"
                className="inline-block transition-transform duration-200 hover:scale-[1.02]"
                aria-label="Nexvaro Digital Home"
              >
                <img
                  src={BRAND.logoSrc}
                  alt="Nexvaro Digital Logo"
                  className="h-11 w-auto object-contain logo-halo"
                />
              </a>
              <p className="text-sm font-medium text-white">{BRAND.tagline}</p>
              <p className="text-xs text-[#AAB4C5] leading-relaxed">
                <span className="font-signature italic text-sm text-white">{BRAND.designer}</span>{' '}
                · {BRAND.designerTitle}
                <br />
                {BRAND.location}
              </p>
            </div>

            {/* Graphic Designing Column */}
            <div>
              <h4 className="font-display text-sm font-bold text-white mb-4">
                Graphic Designing
              </h4>
              <ul className="space-y-2.5 text-sm text-[#AAB4C5]">
                <li>
                  <a href="#graphic-design" className="hover:text-[#00D9FF] transition-colors">
                    Social Media &amp; Thumbnails
                  </a>
                </li>
                <li>
                  <a href="#graphic-design" className="hover:text-[#00D9FF] transition-colors">
                    2D &amp; 3D Logo Designing
                  </a>
                </li>
                <li>
                  <a href="#graphic-design" className="hover:text-[#00D9FF] transition-colors">
                    Business Cards &amp; Flyers
                  </a>
                </li>
                <li>
                  <a href="#graphic-design" className="hover:text-[#00D9FF] transition-colors">
                    Menus, Labels &amp; Packaging
                  </a>
                </li>
                <li>
                  <a href="#graphic-design" className="hover:text-[#00D9FF] transition-colors">
                    Brand Identity Designing
                  </a>
                </li>
              </ul>
            </div>

            {/* Printing Solutions Column */}
            <div>
              <h4 className="font-display text-sm font-bold text-white mb-4">
                Printing Solutions
              </h4>
              <ul className="space-y-2.5 text-sm text-[#AAB4C5]">
                <li>
                  <a href="#printing" className="hover:text-[#00D9FF] transition-colors">
                    Business Cards (300–600 GSM)
                  </a>
                </li>
                <li>
                  <a href="#printing" className="hover:text-[#00D9FF] transition-colors">
                    Flex / Panaflex &amp; Banners
                  </a>
                </li>
                <li>
                  <a href="#printing" className="hover:text-[#00D9FF] transition-colors">
                    Bill Books, Flyers &amp; Brochures
                  </a>
                </li>
                <li>
                  <a href="#printing" className="hover:text-[#00D9FF] transition-colors">
                    Stickers, Labels &amp; Posters
                  </a>
                </li>
                <li>
                  <a href="#printing" className="hover:text-[#00D9FF] transition-colors">
                    Paper Bags, Boxes &amp; Custom
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="font-display text-sm font-bold text-white mb-4">
                Contact Information
              </h4>
              <ul className="space-y-3 text-sm text-[#AAB4C5]">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00D9FF] shrink-0" />
                  <span>{BRAND.location}</span>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to place an order.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#00D9FF] transition-colors tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 text-[#00D9FF] shrink-0" />
                    <span>{BRAND.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-2.5 hover:text-[#00D9FF] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#00D9FF] shrink-0" />
                    <span>{BRAND.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#00D9FF] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#00D9FF] shrink-0" />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/8 py-5 bg-[#080B12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#AAB4C5]">
          <p>
            &copy; {year} {BRAND.displayName}. All rights reserved.
          </p>
          <p>
            {BRAND.tagline} <span className="text-white/25 mx-1" aria-hidden="true">·</span>{' '}
            {BRAND.designer}
          </p>
        </div>
      </div>
    </footer>
  );
}

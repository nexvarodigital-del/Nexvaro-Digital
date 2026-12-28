import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OverviewSections from './components/OverviewSections';
import GraphicDesignSection from './components/GraphicDesignSection';
import PrintingSection from './components/PrintingSection';
import AboutDesigner from './components/AboutDesigner';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { BRAND, type PrintingProductId } from './data/catalog';
import { buildWhatsAppUrl } from './utils/whatsapp';

export default function App() {
  const [selectedProductId, setSelectedProductId] =
    useState<PrintingProductId>('business-cards');

  const scrollToOrderSystem = () => {
    const el = document.getElementById('order-system');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const floatingWaUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to ask about Graphic Designing or Printing Solutions.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#080B12] text-white overflow-x-hidden">
      <Navbar onRequestQuote={scrollToOrderSystem} />

      <main className="flex-1">
        <Hero onRequestQuote={scrollToOrderSystem} />
        <OverviewSections />
        <GraphicDesignSection />
        <PrintingSection
          selectedProductId={selectedProductId}
          onSelectProduct={setSelectedProductId}
        />
        <AboutDesigner />
        <ContactSection />
      </main>

      <Footer />

      {/* Compact Floating WhatsApp Button with Electric Blue Glow */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nexvaro Digital on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 gap-2 rounded-full sm:rounded-lg btn-glow text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </div>
  );
}

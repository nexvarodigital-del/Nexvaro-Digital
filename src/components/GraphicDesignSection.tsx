import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  Copy,
  MessageCircle,
  AlertCircle,
  Share2,
  PenTool,
  LayoutTemplate,
  Package,
  type LucideIcon,
} from 'lucide-react';
import {
  BRAND,
  DESIGN_CATEGORIES,
  GRAPHIC_DESIGN_SERVICES,
  type DesignCategory,
  type GraphicDesignService,
} from '../data/catalog';
import { buildWhatsAppUrl, formatDesignInquiryMessage } from '../utils/whatsapp';
import ArtworkUploader, { type UploadedArtwork } from './ArtworkUploader';
import Reveal from './Reveal';

const CATEGORY_ICONS: Record<Exclude<DesignCategory, 'All'>, LucideIcon> = {
  'Social Media': Share2,
  'Logos & Brand': PenTool,
  'Print Layouts': LayoutTemplate,
  'Labels & Packaging': Package,
};

export default function GraphicDesignSection() {
  const [activeCategory, setActiveCategory] = useState<DesignCategory>('All');
  const [selectedService, setSelectedService] = useState<GraphicDesignService | null>(null);

  // Inquiry Form State
  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [designType, setDesignType] = useState(GRAPHIC_DESIGN_SERVICES[0].title);
  const [requiredSize, setRequiredSize] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');
  const [referenceFile, setReferenceFile] = useState<UploadedArtwork | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredServices =
    activeCategory === 'All'
      ? GRAPHIC_DESIGN_SERVICES
      : GRAPHIC_DESIGN_SERVICES.filter((s) => s.category === activeCategory);

  const openModal = (service: GraphicDesignService) => {
    setSelectedService(service);
    setDesignType(service.title);
    setRequiredSize(service.suggestedSize);
    setQuantity(service.quantityApplicable ? '1' : '');
    setFormError(null);
    setSubmittedMessage(null);
    setCopied(false);
  };

  const closeModal = () => {
    setSelectedService(null);
    setFormError(null);
  };

  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', handleKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKey);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!customerName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!contactNumber.trim() || contactNumber.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid contact number.');
      return;
    }
    if (!designType.trim()) {
      setFormError('Please select a design type.');
      return;
    }
    if (!requiredSize.trim()) {
      setFormError('Please specify the required size or dimensions.');
      return;
    }
    if (!description.trim()) {
      setFormError('Please add a brief design description so we can prepare your quote.');
      return;
    }

    const msg = formatDesignInquiryMessage({
      customerName: customerName.trim(),
      contactNumber: contactNumber.trim(),
      designType: designType.trim(),
      requiredSize: requiredSize.trim(),
      quantity: quantity.trim(),
      description: description.trim(),
      referenceFileName: referenceFile?.name,
    });

    setSubmittedMessage(msg);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2.5 text-sm bg-[#080B12]/90 border border-white/15 rounded-lg text-white placeholder:text-[#AAB4C5]/50 focus:outline-none focus:ring-2 focus:ring-[#087BFF] focus:border-[#00D9FF] transition-colors';

  return (
    <section
      id="graphic-design"
      className="relative bg-[#0D1424] dark-section-grid border-b border-white/5 py-18 sm:py-24 overflow-hidden"
    >
      {/* Subtle blue lighting sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-120px] w-[480px] h-[480px] rounded-full bg-[#087BFF]/14 blur-3xl animate-orb-a"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9FF] mb-2">Division 01 · 17 Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Graphic Designing Services
            </h2>
            <p className="mt-3 text-[#AAB4C5] text-base leading-relaxed">
              Every design service is delivered as a clean, sharp visual asset sized accurately for
              its screen or print format. Select any service to send your design inquiry directly.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Graphic Designing Services"
            className="flex items-center gap-1 p-1 bg-[#080B12]/90 border border-[#087BFF]/25 rounded-lg overflow-x-auto max-w-full"
          >
            {DESIGN_CATEGORIES.map((category) => (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer min-h-[38px] ${
                  activeCategory === category
                    ? 'bg-[#087BFF] text-white shadow-[0_0_18px_-4px_rgba(8,123,255,0.75)]'
                    : 'text-[#AAB4C5] hover:text-white hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Dark Glass Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filteredServices.map((service) => {
            const Icon = CATEGORY_ICONS[service.category];
            return (
              <article
                key={service.id}
                className="group glass-card rounded-xl p-6 flex flex-col justify-between hover:-translate-y-1 animate-fade-in-up"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#087BFF]/14 border border-[#087BFF]/25 text-[#00D9FF] flex items-center justify-center transition-all duration-200 group-hover:bg-[#087BFF]/25 group-hover:border-[#00D9FF]/50">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs tabular-nums text-[#AAB4C5]/60">{service.index}</span>
                  </div>

                  <p className="text-xs text-[#00D9FF]/90 mb-1">{service.category}</p>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#AAB4C5] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span
                    className="text-xs text-[#AAB4C5]/80 truncate max-w-[160px]"
                    title={service.suggestedSize}
                  >
                    {service.suggestedSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal(service)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#087BFF]/18 border border-[#087BFF]/40 hover:bg-[#087BFF] hover:border-[#00D9FF] hover:shadow-[0_0_20px_-4px_rgba(0,217,255,0.5)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
                  >
                    Request Design
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Dark Glass Graphic Design Inquiry Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04070D]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="design-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="bg-[#0D1424] rounded-xl border border-[#087BFF]/35 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[0_24px_80px_rgba(0,0,0,0.75)] animate-fade-in-up">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-[#0D1424]/95 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#00D9FF]">Graphic Design Inquiry</p>
                <h3 id="design-modal-title" className="font-display text-xl font-bold text-white">
                  {designType}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 text-[#AAB4C5] hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                aria-label="Close design inquiry form"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {!submittedMessage ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="gd-name" className="block text-sm font-medium text-white mb-1.5">
                        Customer Name <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="gd-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your full name"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="gd-contact" className="block text-sm font-medium text-white mb-1.5">
                        Contact Number <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="gd-contact"
                        type="tel"
                        required
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="e.g. 0300-1234567"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="gd-type" className="block text-sm font-medium text-white mb-1.5">
                      Design Type <span className="text-[#00D9FF]">*</span>
                    </label>
                    <select
                      id="gd-type"
                      value={designType}
                      onChange={(e) => {
                        setDesignType(e.target.value);
                        const match = GRAPHIC_DESIGN_SERVICES.find((s) => s.title === e.target.value);
                        if (match) {
                          setRequiredSize(match.suggestedSize);
                        }
                      }}
                      className={inputCls}
                    >
                      {GRAPHIC_DESIGN_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="gd-size" className="block text-sm font-medium text-white mb-1.5">
                        Required Size <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="gd-size"
                        type="text"
                        required
                        value={requiredSize}
                        onChange={(e) => setRequiredSize(e.target.value)}
                        placeholder="e.g. 1080 × 1080 px or A4"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="gd-qty" className="block text-sm font-medium text-white mb-1.5">
                        Quantity <span className="text-[#AAB4C5]/70 font-normal">(if applicable)</span>
                      </label>
                      <input
                        id="gd-qty"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="e.g. 5 posts, 1 concept"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="gd-desc" className="block text-sm font-medium text-white mb-1.5">
                      Design Description <span className="text-[#00D9FF]">*</span>
                    </label>
                    <textarea
                      id="gd-desc"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe your brand name, text content, preferred colors, and any visual style notes..."
                      className={`${inputCls} resize-y`}
                    />
                  </div>

                  <ArtworkUploader
                    id="gd-reference-upload"
                    label="Reference File Upload (optional)"
                    helperText="Upload logo, sketch, or style reference — PDF, JPG, PNG"
                    value={referenceFile}
                    onChange={setReferenceFile}
                  />

                  {formError && (
                    <div
                      className="p-3 rounded-lg bg-red-500/10 border border-red-400/35 text-sm text-red-300 flex items-start gap-2"
                      role="alert"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-5 py-2.5 text-sm font-medium btn-dark-glass rounded-lg cursor-pointer min-h-[44px]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white btn-glow rounded-lg cursor-pointer min-h-[44px]"
                    >
                      Prepare Inquiry for WhatsApp
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#087BFF]/15 border border-[#00D9FF]/35">
                    <CheckCircle2 className="w-5 h-5 text-[#00D9FF] shrink-0 mt-0.5" />
                    <div className="text-sm text-white">
                      <p className="font-semibold">Inquiry Summary Ready</p>
                      <p className="text-[#AAB4C5] mt-1">
                        Click below to send your formatted design request to {BRAND.whatsappDisplay}{' '}
                        on WhatsApp.
                        {referenceFile && (
                          <span className="block mt-1 font-medium text-[#00D9FF]">
                            Remember to attach &ldquo;{referenceFile.name}&rdquo; directly inside
                            the WhatsApp chat.
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#080B12] border border-white/10 text-xs sm:text-sm text-[#E2E8F0] whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white btn-glow rounded-lg min-h-[46px]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Submit Inquiry via WhatsApp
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
                    onClick={() => setSubmittedMessage(null)}
                    className="w-full text-center text-sm font-medium text-[#AAB4C5] hover:text-[#00D9FF] py-2 cursor-pointer transition-colors"
                  >
                    Edit Inquiry Details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

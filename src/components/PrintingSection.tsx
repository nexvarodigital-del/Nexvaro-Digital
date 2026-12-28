import { useState, useRef, type FormEvent } from 'react';
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Lock,
  Info,
  CreditCard,
  Maximize2,
  Flag,
  BookOpen,
  FileText,
  BookMarked,
  Sticker,
  Tag,
  Image as ImageIcon,
  ShoppingBag,
  Package,
  Sliders,
  type LucideIcon,
} from 'lucide-react';
import {
  BRAND,
  PRINTING_PRODUCTS,
  BUSINESS_CARD_FIXED_SIZE,
  BUSINESS_CARD_MIN_QTY,
  BUSINESS_CARD_MATERIALS,
  FLEX_MATERIALS,
  FLEX_REQUIREMENTS,
  STICKER_MATERIALS,
  STICKER_SHAPES,
  STICKER_FINISHINGS,
  PAPER_MATERIALS,
  BILL_BOOK_BINDINGS,
  BILL_BOOK_PARTS,
  BROCHURE_FOLDS,
  OTHER_PRODUCT_PAPER_OPTIONS,
  OTHER_PRODUCT_FINISHINGS,
  type PrintingProductId,
  type PaperMaterialKey,
} from '../data/catalog';
import { buildWhatsAppUrl, formatPrintingOrderMessage } from '../utils/whatsapp';
import ArtworkUploader, { type UploadedArtwork } from './ArtworkUploader';
import Reveal from './Reveal';

const PRODUCT_ICONS: Record<PrintingProductId, LucideIcon> = {
  'business-cards': CreditCard,
  'flex-panaflex': Maximize2,
  banners: Flag,
  'bill-books': BookOpen,
  flyers: FileText,
  brochures: BookMarked,
  stickers: Sticker,
  labels: Tag,
  posters: ImageIcon,
  'paper-bags': ShoppingBag,
  'packaging-boxes': Package,
  'custom-printing': Sliders,
};

interface PrintingSectionProps {
  selectedProductId: PrintingProductId;
  onSelectProduct: (id: PrintingProductId) => void;
}

export default function PrintingSection({
  selectedProductId,
  onSelectProduct,
}: PrintingSectionProps) {
  const configuratorRef = useRef<HTMLDivElement | null>(null);
  const selectedProduct =
    PRINTING_PRODUCTS.find((p) => p.id === selectedProductId) ?? PRINTING_PRODUCTS[0];

  // ---------------- BUSINESS CARDS STATE ----------------
  const [bcMaterialId, setBcMaterialId] = useState(BUSINESS_CARD_MATERIALS[0].id);
  const [bcSides, setBcSides] = useState<'Single Side' | 'Double Side'>('Double Side');
  const [bcRoundCorner, setBcRoundCorner] = useState(false);
  const [bcQty, setBcQty] = useState(String(BUSINESS_CARD_MIN_QTY));

  // ---------------- FLEX / PANAFLEX STATE ----------------
  const [flexWidth, setFlexWidth] = useState('10');
  const [flexHeight, setFlexHeight] = useState('4');
  const [flexUnit, setFlexUnit] = useState<'Feet' | 'Inches'>('Feet');
  const [flexMaterialId, setFlexMaterialId] = useState(FLEX_MATERIALS[1].id);
  const [flexGsm, setFlexGsm] = useState(FLEX_MATERIALS[1].gsmOptions[1]);
  const [flexReq, setFlexReq] = useState<string>(FLEX_REQUIREMENTS[1]);
  const [flexQty, setFlexQty] = useState('1');

  // ---------------- BILL BOOKS STATE ----------------
  const [bbSize, setBbSize] = useState('8.5 × 5.5 inches (Half A4)');
  const [bbPages, setBbPages] = useState('100');
  const [bbPaperGsm, setBbPaperGsm] = useState(PAPER_MATERIALS['Offset Paper'].gsmOptions[1]);
  const [bbBinding, setBbBinding] = useState<string>(BILL_BOOK_BINDINGS[1]);
  const [bbParts, setBbParts] = useState<string>(BILL_BOOK_PARTS[1]);
  const [bbQty, setBbQty] = useState('1000');

  // ---------------- FLYERS STATE ----------------
  const [flSize, setFlSize] = useState('A5 (5.8 × 8.3 inches)');
  const [flPaperType, setFlPaperType] = useState<PaperMaterialKey>('Art Paper');
  const [flGsm, setFlGsm] = useState('130 GSM');
  const [flSides, setFlSides] = useState<'Single Sided' | 'Double Sided'>('Double Sided');
  const [flFinish, setFlFinish] = useState<'Matte Finish' | 'Gloss Finish'>('Gloss Finish');
  const [flQty, setFlQty] = useState('1000');

  // ---------------- BROCHURES STATE ----------------
  const [brSize, setBrSize] = useState('A4 Open (11.7 × 8.3 inches)');
  const [brPaperType, setBrPaperType] = useState<PaperMaterialKey>('Art Paper');
  const [brGsm, setBrGsm] = useState('150 GSM');
  const [brFold, setBrFold] = useState<string>(BROCHURE_FOLDS[2]);
  const [brSides, setBrSides] = useState<'Single Sided' | 'Double Sided'>('Double Sided');
  const [brFinish, setBrFinish] = useState<'Matte Finish' | 'Gloss Finish'>('Matte Finish');
  const [brQty, setBrQty] = useState('1000');

  // ---------------- STICKERS & LABELS STATE ----------------
  const [stSize, setStSize] = useState('3 × 3 inches');
  const [stShape, setStShape] = useState<string>(STICKER_SHAPES[0]);
  const [stMaterial, setStMaterial] = useState<string>(STICKER_MATERIALS[1]);
  const [stFinish, setStFinish] = useState<string>(STICKER_FINISHINGS[1]);
  const [stQty, setStQty] = useState('1000');

  // ---------------- OTHER PRODUCTS STATE ----------------
  const [otWidth, setOtWidth] = useState('');
  const [otHeight, setOtHeight] = useState('');
  const [otUnit, setOtUnit] = useState<'Inches' | 'Feet' | 'cm' | 'mm'>('Inches');
  const [otCustomSizeNote, setOtCustomSizeNote] = useState('');
  const [otBannerMaterialId, setOtBannerMaterialId] = useState(FLEX_MATERIALS[2].id);
  const [otBannerGsm, setOtBannerGsm] = useState(FLEX_MATERIALS[2].gsmOptions[1]);
  const [otPaperType, setOtPaperType] = useState<string>('Art Card');
  const [otGsm, setOtGsm] = useState('300 GSM');
  const [otSides, setOtSides] = useState<'Single Sided' | 'Double Sided'>('Single Sided');
  const [otFinish, setOtFinish] = useState('Matte Lamination');
  const [otQty, setOtQty] = useState('100');

  // ---------------- SHARED INSTRUCTIONS & ARTWORK ----------------
  const [instructions, setInstructions] = useState('');
  const [artwork, setArtwork] = useState<UploadedArtwork | null>(null);

  // ---------------- CUSTOMER DETAILS STATE ----------------
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [city, setCity] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  // ---------------- VALIDATION & SUBMISSION STATE ----------------
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderMessage, setOrderMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedBcMaterial =
    BUSINESS_CARD_MATERIALS.find((m) => m.id === bcMaterialId) ?? BUSINESS_CARD_MATERIALS[0];
  const selectedFlexMaterial =
    FLEX_MATERIALS.find((m) => m.id === flexMaterialId) ?? FLEX_MATERIALS[0];
  const selectedBannerMaterial =
    FLEX_MATERIALS.find((m) => m.id === otBannerMaterialId) ?? FLEX_MATERIALS[0];

  const handleChooseProductCard = (id: PrintingProductId) => {
    onSelectProduct(id);
    setErrorMsg(null);
    setOrderMessage(null);

    if (id === 'posters') {
      setOtPaperType('Art Paper');
      setOtGsm('170 GSM');
      setOtFinish(OTHER_PRODUCT_FINISHINGS.posters[0]);
    } else if (id === 'paper-bags') {
      setOtPaperType('Kraft Paper');
      setOtGsm('150 GSM');
      setOtFinish(OTHER_PRODUCT_FINISHINGS['paper-bags'][0]);
    } else if (id === 'packaging-boxes') {
      setOtPaperType('Art Card');
      setOtGsm('300 GSM');
      setOtFinish(OTHER_PRODUCT_FINISHINGS['packaging-boxes'][0]);
    } else if (id === 'banners') {
      setOtFinish(OTHER_PRODUCT_FINISHINGS.banners[0]);
    } else if (id === 'custom-printing') {
      setOtPaperType('Art Paper');
      setOtGsm('150 GSM');
      setOtFinish(OTHER_PRODUCT_FINISHINGS['custom-printing'][0]);
    }

    setTimeout(() => {
      configuratorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  // Compute live Flex area (dimension reference only, zero pricing)
  const flexAreaSqFt = (() => {
    const w = parseFloat(flexWidth);
    const h = parseFloat(flexHeight);
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
    const area = flexUnit === 'Feet' ? w * h : (w / 12) * (h / 12);
    return area.toFixed(2);
  })();

  const getLiveSummary = () => {
    switch (selectedProductId) {
      case 'business-cards': {
        const sides =
          selectedBcMaterial.sidesMode === 'fixed-double' ? 'Double Side (Fixed)' : bcSides;
        return {
          productName: 'Business Cards',
          size: BUSINESS_CARD_FIXED_SIZE,
          quantity: `${Number(bcQty || 0).toLocaleString()} cards`,
          material: selectedBcMaterial.name,
          gsm: selectedBcMaterial.gsm,
          sides,
          finishing: bcRoundCorner ? 'Round Corners' : 'Standard Square Corners',
          requirements: selectedBcMaterial.finishNote,
          numericQty: parseInt(bcQty, 10),
          minQty: BUSINESS_CARD_MIN_QTY,
        };
      }
      case 'flex-panaflex': {
        const sizeStr =
          flexWidth && flexHeight
            ? `${flexWidth} × ${flexHeight} ${flexUnit}${flexAreaSqFt ? ` (${flexAreaSqFt} sq ft)` : ''}`
            : 'Custom size required';
        return {
          productName: 'Flex / Panaflex',
          size: sizeStr,
          quantity: flexQty ? `${flexQty} piece(s)` : '',
          material: selectedFlexMaterial.name,
          gsm: flexGsm,
          sides: 'Single Sided',
          finishing: flexReq,
          requirements: selectedFlexMaterial.description,
          numericQty: parseInt(flexQty, 10),
          minQty: 1,
        };
      }
      case 'bill-books': {
        return {
          productName: 'Bill Books',
          size: bbSize || 'Custom Size',
          quantity: `${Number(bbQty || 0).toLocaleString()} copies`,
          material: 'Offset Paper',
          gsm: bbPaperGsm,
          sides: 'Single Sided (Book Pages)',
          finishing: bbBinding,
          requirements: `${bbParts} · ${bbPages || '—'} Pages per book`,
          numericQty: parseInt(bbQty, 10),
          minQty: 1000,
        };
      }
      case 'flyers': {
        return {
          productName: 'Flyers',
          size: flSize || 'Custom Size',
          quantity: `${Number(flQty || 0).toLocaleString()} flyers`,
          material: flPaperType,
          gsm: flGsm,
          sides: flSides,
          finishing: flFinish,
          requirements: 'Offset / Digital Commercial Print',
          numericQty: parseInt(flQty, 10),
          minQty: 1000,
        };
      }
      case 'brochures': {
        return {
          productName: 'Brochures',
          size: brSize || 'Custom Dimensions',
          quantity: `${Number(brQty || 0).toLocaleString()} brochures`,
          material: brPaperType,
          gsm: brGsm,
          sides: brSides,
          finishing: `${brFinish} · ${brFold}`,
          requirements: `Folding Style: ${brFold}`,
          numericQty: parseInt(brQty, 10),
          minQty: 1000,
        };
      }
      case 'stickers':
      case 'labels': {
        const label = selectedProductId === 'stickers' ? 'Stickers' : 'Labels';
        return {
          productName: label,
          size: stSize || 'Custom Size',
          quantity: `${Number(stQty || 0).toLocaleString()} pcs`,
          material: stMaterial,
          gsm: '',
          sides: 'Single Sided',
          finishing: stFinish,
          requirements: `Shape: ${stShape}`,
          numericQty: parseInt(stQty, 10),
          minQty: 1000,
        };
      }
      case 'banners': {
        const dim =
          otWidth && otHeight
            ? `${otWidth} × ${otHeight} ${otUnit}${otCustomSizeNote ? ` (${otCustomSizeNote})` : ''}`
            : otCustomSizeNote || 'Custom size required';
        return {
          productName: 'Banners',
          size: dim,
          quantity: otQty ? `${otQty} pcs` : '',
          material: selectedBannerMaterial.name,
          gsm: otBannerGsm,
          sides: otSides,
          finishing: otFinish,
          requirements: 'Large-format banner printing',
          numericQty: parseInt(otQty, 10),
          minQty: 1,
        };
      }
      default: {
        const dim =
          otWidth && otHeight
            ? `${otWidth} × ${otHeight} ${otUnit}${otCustomSizeNote ? ` (${otCustomSizeNote})` : ''}`
            : otCustomSizeNote || 'Custom size required';
        const isFlexCustom =
          selectedProductId === 'custom-printing' &&
          FLEX_MATERIALS.some((f) => f.name === otPaperType);
        return {
          productName: selectedProduct.name,
          size: dim,
          quantity: otQty ? `${otQty} pcs` : '',
          material: otPaperType,
          gsm: isFlexCustom ? otBannerGsm : otGsm,
          sides: otSides,
          finishing: otFinish,
          requirements: 'Custom printing specifications',
          numericQty: parseInt(otQty, 10),
          minQty: 1,
        };
      }
    }
  };

  const liveSummary = getLiveSummary();
  const minQtyNotMet =
    !Number.isFinite(liveSummary.numericQty) || liveSummary.numericQty < liveSummary.minQty;

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (minQtyNotMet) {
      setErrorMsg(
        `Minimum order quantity for ${liveSummary.productName} is ${liveSummary.minQty.toLocaleString()}. Please adjust the quantity.`
      );
      return;
    }

    if (selectedProductId === 'flex-panaflex') {
      const w = parseFloat(flexWidth);
      const h = parseFloat(flexHeight);
      if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0) {
        setErrorMsg('Please enter valid width and height dimensions for Flex / Panaflex.');
        return;
      }
    }

    if (
      ['banners', 'posters', 'paper-bags', 'packaging-boxes', 'custom-printing'].includes(
        selectedProductId
      )
    ) {
      const hasWH = parseFloat(otWidth) > 0 && parseFloat(otHeight) > 0;
      if (!hasWH && !otCustomSizeNote.trim()) {
        setErrorMsg(
          `Please enter Width & Height or describe the custom size for ${selectedProduct.name}.`
        );
        return;
      }
    }

    if (!fullName.trim()) {
      setErrorMsg('Please enter your Full Name.');
      return;
    }

    if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid Phone Number.');
      return;
    }

    const effectiveWhatsApp = sameAsPhone ? phoneNumber.trim() : whatsappNumber.trim();
    if (!effectiveWhatsApp || effectiveWhatsApp.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid WhatsApp Number.');
      return;
    }

    if (!city.trim()) {
      setErrorMsg('Please enter your City.');
      return;
    }

    const formatted = formatPrintingOrderMessage({
      customerName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      whatsappNumber: effectiveWhatsApp,
      city: city.trim(),
      deliveryAddress: deliveryAddress.trim(),
      productName: liveSummary.productName,
      size: liveSummary.size,
      quantity: liveSummary.quantity,
      material: liveSummary.material,
      gsm: liveSummary.gsm,
      sides: liveSummary.sides,
      finishing: liveSummary.finishing,
      requirements: liveSummary.requirements,
      instructions: instructions.trim(),
      artworkFileName: artwork?.name,
    });

    setOrderMessage(formatted);
  };

  const handleCopyMessage = async () => {
    if (!orderMessage) return;
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2.5 text-sm bg-[#080B12]/90 border border-white/15 rounded-lg text-white placeholder:text-[#AAB4C5]/45 focus:outline-none focus:ring-2 focus:ring-[#087BFF] focus:border-[#00D9FF] transition-colors';
  const labelCls = 'block text-sm font-medium text-white mb-1.5';
  const toggleBtn = (active: boolean) =>
    `py-2.5 px-3 text-sm font-medium rounded-lg border transition-all duration-150 cursor-pointer min-h-[42px] ${
      active
        ? 'bg-[#087BFF] text-white border-[#00D9FF]/60 shadow-[0_0_16px_-4px_rgba(8,123,255,0.65)]'
        : 'bg-[#080B12]/70 text-[#AAB4C5] border-white/15 hover:border-[#00D9FF]/45 hover:text-white'
    }`;

  return (
    <section
      id="printing"
      className="relative bg-[#080B12] dark-grid-pattern border-b border-white/5 py-18 sm:py-24 overflow-hidden"
    >
      {/* Ambient blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-140px] w-[520px] h-[520px] rounded-full bg-[#087BFF]/14 blur-3xl animate-orb-b"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#00D9FF] mb-2">Division 02 · 12 Products</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Printing Solutions
          </h2>
          <p className="mt-3 text-[#AAB4C5] text-base leading-relaxed">
            Choose any printing product below to open its exact specification form, attach your
            artwork, inspect the live order summary, and submit directly via WhatsApp.
          </p>
        </Reveal>

        {/* 12 Dark Glass Printing Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-16">
          {PRINTING_PRODUCTS.map((product) => {
            const isSelected = product.id === selectedProductId;
            const Icon = PRODUCT_ICONS[product.id];
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => handleChooseProductCard(product.id)}
                className={`text-left rounded-xl p-5 flex flex-col justify-between transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] hover:-translate-y-1 ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#087BFF]/28 via-[#0D1424] to-[#0D1424] text-white border border-[#00D9FF]/65 shadow-[0_0_28px_-8px_rgba(0,217,255,0.4)]'
                    : 'glass-card text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
                        isSelected
                          ? 'bg-[#00D9FF]/20 border-[#00D9FF]/55 text-[#00D9FF]'
                          : 'bg-[#087BFF]/14 border-[#087BFF]/25 text-[#00D9FF]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs tabular-nums text-[#AAB4C5]/60">{product.index}</span>
                  </div>

                  <p className="text-[11px] font-medium text-[#00D9FF] mb-1">
                    {product.specHighlight}
                  </p>
                  <h3 className="font-display text-lg font-bold leading-snug text-white">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#AAB4C5]">
                    {product.shortDesc}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                    isSelected ? 'border-[#00D9FF]/30 text-[#00D9FF]' : 'border-white/10 text-[#00D9FF]/90'
                  }`}
                >
                  <span>{isSelected ? 'Configuring Now' : 'Select & Configure'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Customer Order System */}
        <div
          ref={configuratorRef}
          id="order-system"
          className="scroll-mt-24 grid lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Product Specification Form + Customer Details */}
          <form
            onSubmit={handleSubmitOrder}
            noValidate
            className="lg:col-span-7 xl:col-span-8 glass-card rounded-xl p-6 sm:p-8 space-y-8"
          >
            {/* Active Product Selector Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#00D9FF]">Customer Order System</p>
                <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                  {selectedProduct.name} Order Form
                </h3>
              </div>

              <div className="w-full sm:w-64">
                <label htmlFor="product-switcher" className="sr-only">
                  Switch Printing Product
                </label>
                <select
                  id="product-switcher"
                  value={selectedProductId}
                  onChange={(e) => handleChooseProductCard(e.target.value as PrintingProductId)}
                  className={inputCls}
                >
                  {PRINTING_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.index}. {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* DYNAMIC PRODUCT-SPECIFIC FIELDS */}
            <div className="space-y-5">
              {/* 1. BUSINESS CARDS */}
              {selectedProductId === 'business-cards' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <span className={labelCls}>Fixed Standard Size</span>
                      <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#080B12]/70 border border-white/15 rounded-lg text-sm tabular-nums font-semibold text-white">
                        <span>{BUSINESS_CARD_FIXED_SIZE}</span>
                        <Lock className="w-4 h-4 text-[#00D9FF]" aria-hidden="true" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="bc-qty" className={labelCls}>
                        Quantity{' '}
                        <span className="text-[#AAB4C5] font-normal">(Min 1,000 cards)</span>
                      </label>
                      <input
                        id="bc-qty"
                        type="number"
                        min={BUSINESS_CARD_MIN_QTY}
                        step={500}
                        value={bcQty}
                        onChange={(e) => setBcQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  {/* Exact 9 Material & GSM Selection */}
                  <div>
                    <label htmlFor="bc-material" className={labelCls}>
                      Card Material <span className="text-[#00D9FF]">*</span>
                    </label>
                    <select
                      id="bc-material"
                      value={bcMaterialId}
                      onChange={(e) => {
                        const next = BUSINESS_CARD_MATERIALS.find((m) => m.id === e.target.value);
                        setBcMaterialId(e.target.value);
                        if (next) {
                          setBcSides(next.defaultSides);
                        }
                      }}
                      className={inputCls}
                    >
                      {BUSINESS_CARD_MATERIALS.map((mat) => (
                        <option key={mat.id} value={mat.id}>
                          {mat.name} — {mat.gsm}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1.5 text-xs text-[#AAB4C5]">{selectedBcMaterial.finishNote}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <span className={labelCls}>GSM (Automatic)</span>
                      <div className="px-3.5 py-2.5 bg-[#087BFF]/15 border border-[#00D9FF]/40 rounded-lg text-sm tabular-nums font-semibold text-[#00D9FF]">
                        {selectedBcMaterial.gsm}
                      </div>
                    </div>

                    <div>
                      <span className={labelCls}>Printing Sides</span>
                      {selectedBcMaterial.sidesMode === 'fixed-double' ? (
                        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#080B12]/70 border border-white/15 rounded-lg text-sm font-medium text-white">
                          <span>Double Side (D/Side)</span>
                          <Lock className="w-4 h-4 text-[#00D9FF]" aria-hidden="true" />
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {(['Single Side', 'Double Side'] as const).map((side) => (
                            <button
                              key={side}
                              type="button"
                              onClick={() => setBcSides(side)}
                              className={toggleBtn(bcSides === side)}
                            >
                              {side}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <label className="inline-flex items-center gap-3 p-3.5 bg-[#080B12]/70 border border-white/15 rounded-lg cursor-pointer hover:border-[#00D9FF]/45 transition-colors w-full sm:w-auto">
                    <input
                      type="checkbox"
                      checked={bcRoundCorner}
                      onChange={(e) => setBcRoundCorner(e.target.checked)}
                      className="w-4 h-4 accent-[#087BFF] rounded"
                    />
                    <span className="text-sm font-medium text-white">Add Round Corners</span>
                  </label>
                </>
              )}

              {/* 2. FLEX / PANAFLEX */}
              {selectedProductId === 'flex-panaflex' && (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label htmlFor="flex-w" className={labelCls}>
                        Width <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="flex-w"
                        type="number"
                        min={0.1}
                        step="any"
                        value={flexWidth}
                        onChange={(e) => setFlexWidth(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="flex-h" className={labelCls}>
                        Height <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="flex-h"
                        type="number"
                        min={0.1}
                        step="any"
                        value={flexHeight}
                        onChange={(e) => setFlexHeight(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="flex-unit" className={labelCls}>
                        Unit
                      </label>
                      <select
                        id="flex-unit"
                        value={flexUnit}
                        onChange={(e) => setFlexUnit(e.target.value as 'Feet' | 'Inches')}
                        className={inputCls}
                      >
                        <option value="Feet">Feet</option>
                        <option value="Inches">Inches</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="flex-qty" className={labelCls}>
                        Quantity
                      </label>
                      <input
                        id="flex-qty"
                        type="number"
                        min={1}
                        value={flexQty}
                        onChange={(e) => setFlexQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  {flexAreaSqFt && (
                    <p className="text-xs text-[#AAB4C5] flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-[#00D9FF]" />
                      Calculated area per piece:{' '}
                      <span className="tabular-nums font-semibold text-white">
                        {flexAreaSqFt} sq ft
                      </span>
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="flex-mat" className={labelCls}>
                        Flex Material
                      </label>
                      <select
                        id="flex-mat"
                        value={flexMaterialId}
                        onChange={(e) => {
                          const next = FLEX_MATERIALS.find((m) => m.id === e.target.value);
                          setFlexMaterialId(e.target.value);
                          if (next) setFlexGsm(next.gsmOptions[0]);
                        }}
                        className={inputCls}
                      >
                        {FLEX_MATERIALS.map((mat) => (
                          <option key={mat.id} value={mat.id}>
                            {mat.name}
                          </option>
                        ))}
                      </select>
                      <p className="mt-1.5 text-xs text-[#AAB4C5]">
                        {selectedFlexMaterial.description}
                      </p>
                    </div>

                    <div>
                      <label htmlFor="flex-gsm" className={labelCls}>
                        Applicable GSM
                      </label>
                      <select
                        id="flex-gsm"
                        value={flexGsm}
                        onChange={(e) => setFlexGsm(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      >
                        {selectedFlexMaterial.gsmOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="flex-req" className={labelCls}>
                      Printing Requirements
                    </label>
                    <select
                      id="flex-req"
                      value={flexReq}
                      onChange={(e) => setFlexReq(e.target.value)}
                      className={inputCls}
                    >
                      {FLEX_REQUIREMENTS.map((req) => (
                        <option key={req} value={req}>
                          {req}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* 3. BILL BOOKS */}
              {selectedProductId === 'bill-books' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bb-size" className={labelCls}>
                        Custom Size
                      </label>
                      <input
                        id="bb-size"
                        type="text"
                        value={bbSize}
                        onChange={(e) => setBbSize(e.target.value)}
                        placeholder="e.g. A4, Half A4 (8.5 × 5.5 in), Custom"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="bb-pages" className={labelCls}>
                        Number of Pages (per book)
                      </label>
                      <input
                        id="bb-pages"
                        type="number"
                        min={1}
                        value={bbPages}
                        onChange={(e) => setBbPages(e.target.value)}
                        placeholder="e.g. 50 or 100"
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <span className={labelCls}>Paper Type</span>
                      <div className="px-3.5 py-2.5 bg-[#080B12]/70 border border-white/15 rounded-lg text-sm font-medium text-white">
                        Offset Paper
                      </div>
                    </div>
                    <div>
                      <label htmlFor="bb-gsm" className={labelCls}>
                        Paper GSM
                      </label>
                      <select
                        id="bb-gsm"
                        value={bbPaperGsm}
                        onChange={(e) => setBbPaperGsm(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      >
                        {PAPER_MATERIALS['Offset Paper'].gsmOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bb-qty" className={labelCls}>
                        Copies{' '}
                        <span className="text-[#AAB4C5] font-normal">(Min 1,000)</span>
                      </label>
                      <input
                        id="bb-qty"
                        type="number"
                        min={1000}
                        step={500}
                        value={bbQty}
                        onChange={(e) => setBbQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bb-binding" className={labelCls}>
                        Binding Type
                      </label>
                      <select
                        id="bb-binding"
                        value={bbBinding}
                        onChange={(e) => setBbBinding(e.target.value)}
                        className={inputCls}
                      >
                        {BILL_BOOK_BINDINGS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bb-parts" className={labelCls}>
                        Single or Multiple Parts
                      </label>
                      <select
                        id="bb-parts"
                        value={bbParts}
                        onChange={(e) => setBbParts(e.target.value)}
                        className={inputCls}
                      >
                        {BILL_BOOK_PARTS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* 4. FLYERS */}
              {selectedProductId === 'flyers' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fl-size" className={labelCls}>
                        Custom Size
                      </label>
                      <input
                        id="fl-size"
                        type="text"
                        value={flSize}
                        onChange={(e) => setFlSize(e.target.value)}
                        placeholder="e.g. A4, A5, A6, DL, or Custom"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="fl-qty" className={labelCls}>
                        Quantity{' '}
                        <span className="text-[#AAB4C5] font-normal">(Min 1,000)</span>
                      </label>
                      <input
                        id="fl-qty"
                        type="number"
                        min={1000}
                        step={500}
                        value={flQty}
                        onChange={(e) => setFlQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fl-paper" className={labelCls}>
                        Paper Type
                      </label>
                      <select
                        id="fl-paper"
                        value={flPaperType}
                        onChange={(e) => {
                          const key = e.target.value as PaperMaterialKey;
                          setFlPaperType(key);
                          setFlGsm(PAPER_MATERIALS[key].gsmOptions[0]);
                        }}
                        className={inputCls}
                      >
                        {(['Art Paper', 'Offset Paper'] as PaperMaterialKey[]).map((key) => (
                          <option key={key} value={key}>
                            {key}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="fl-gsm" className={labelCls}>
                        Paper GSM
                      </label>
                      <select
                        id="fl-gsm"
                        value={flGsm}
                        onChange={(e) => setFlGsm(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      >
                        {PAPER_MATERIALS[flPaperType].gsmOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <span className={labelCls}>Printing Sides</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Single Sided', 'Double Sided'] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setFlSides(s)}
                            className={toggleBtn(flSides === s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className={labelCls}>Finishing</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Matte Finish', 'Gloss Finish'] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setFlFinish(f)}
                            className={toggleBtn(flFinish === f)}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* 5. BROCHURES */}
              {selectedProductId === 'brochures' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="br-size" className={labelCls}>
                        Custom Dimensions
                      </label>
                      <input
                        id="br-size"
                        type="text"
                        value={brSize}
                        onChange={(e) => setBrSize(e.target.value)}
                        placeholder="e.g. A4 Open (11.7 × 8.3 in)"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="br-qty" className={labelCls}>
                        Quantity{' '}
                        <span className="text-[#AAB4C5] font-normal">(Min 1,000)</span>
                      </label>
                      <input
                        id="br-qty"
                        type="number"
                        min={1000}
                        step={500}
                        value={brQty}
                        onChange={(e) => setBrQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="br-paper" className={labelCls}>
                        Paper Type
                      </label>
                      <select
                        id="br-paper"
                        value={brPaperType}
                        onChange={(e) => {
                          const key = e.target.value as PaperMaterialKey;
                          setBrPaperType(key);
                          setBrGsm(PAPER_MATERIALS[key].gsmOptions[0]);
                        }}
                        className={inputCls}
                      >
                        {(['Art Paper', 'Art Card'] as PaperMaterialKey[]).map((key) => (
                          <option key={key} value={key}>
                            {key}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="br-gsm" className={labelCls}>
                        GSM
                      </label>
                      <select
                        id="br-gsm"
                        value={brGsm}
                        onChange={(e) => setBrGsm(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      >
                        {PAPER_MATERIALS[brPaperType].gsmOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="br-fold" className={labelCls}>
                        Folding Style
                      </label>
                      <select
                        id="br-fold"
                        value={brFold}
                        onChange={(e) => setBrFold(e.target.value)}
                        className={inputCls}
                      >
                        {BROCHURE_FOLDS.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <span className={labelCls}>Printing Sides</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Single Sided', 'Double Sided'] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setBrSides(s)}
                            className={toggleBtn(brSides === s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className={labelCls}>Finishing</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Matte Finish', 'Gloss Finish'] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setBrFinish(f)}
                            className={toggleBtn(brFinish === f)}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* 6. STICKERS & LABELS */}
              {(selectedProductId === 'stickers' || selectedProductId === 'labels') && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="st-size" className={labelCls}>
                        Custom Size
                      </label>
                      <input
                        id="st-size"
                        type="text"
                        value={stSize}
                        onChange={(e) => setStSize(e.target.value)}
                        placeholder="e.g. 2 × 2 inches, 3 × 5 inches"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="st-qty" className={labelCls}>
                        Quantity{' '}
                        <span className="text-[#AAB4C5] font-normal">(Min 1,000)</span>
                      </label>
                      <input
                        id="st-qty"
                        type="number"
                        min={1000}
                        step={500}
                        value={stQty}
                        onChange={(e) => setStQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="st-material" className={labelCls}>
                        Material
                      </label>
                      <select
                        id="st-material"
                        value={stMaterial}
                        onChange={(e) => setStMaterial(e.target.value)}
                        className={inputCls}
                      >
                        {STICKER_MATERIALS.map((mat) => (
                          <option key={mat} value={mat}>
                            {mat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="st-shape" className={labelCls}>
                        Shape
                      </label>
                      <select
                        id="st-shape"
                        value={stShape}
                        onChange={(e) => setStShape(e.target.value)}
                        className={inputCls}
                      >
                        {STICKER_SHAPES.map((sh) => (
                          <option key={sh} value={sh}>
                            {sh}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="st-finish" className={labelCls}>
                        Finishing
                      </label>
                      <select
                        id="st-finish"
                        value={stFinish}
                        onChange={(e) => setStFinish(e.target.value)}
                        className={inputCls}
                      >
                        {STICKER_FINISHINGS.map((fin) => (
                          <option key={fin} value={fin}>
                            {fin}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* 7. OTHER PRODUCTS */}
              {['banners', 'posters', 'paper-bags', 'packaging-boxes', 'custom-printing'].includes(
                selectedProductId
              ) && (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label htmlFor="ot-w" className={labelCls}>
                        Width
                      </label>
                      <input
                        id="ot-w"
                        type="number"
                        min={0.1}
                        step="any"
                        value={otWidth}
                        onChange={(e) => setOtWidth(e.target.value)}
                        placeholder="e.g. 12"
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="ot-h" className={labelCls}>
                        Height
                      </label>
                      <input
                        id="ot-h"
                        type="number"
                        min={0.1}
                        step="any"
                        value={otHeight}
                        onChange={(e) => setOtHeight(e.target.value)}
                        placeholder="e.g. 18"
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="ot-unit" className={labelCls}>
                        Unit
                      </label>
                      <select
                        id="ot-unit"
                        value={otUnit}
                        onChange={(e) =>
                          setOtUnit(e.target.value as 'Inches' | 'Feet' | 'cm' | 'mm')
                        }
                        className={inputCls}
                      >
                        <option value="Inches">Inches</option>
                        <option value="Feet">Feet</option>
                        <option value="cm">cm</option>
                        <option value="mm">mm</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="ot-qty" className={labelCls}>
                        Quantity
                      </label>
                      <input
                        id="ot-qty"
                        type="number"
                        min={1}
                        value={otQty}
                        onChange={(e) => setOtQty(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ot-size-note" className={labelCls}>
                      Custom Size Description{' '}
                      <span className="text-[#AAB4C5]/70 font-normal">
                        (e.g., gusset/depth for bags or boxes)
                      </span>
                    </label>
                    <input
                      id="ot-size-note"
                      type="text"
                      value={otCustomSizeNote}
                      onChange={(e) => setOtCustomSizeNote(e.target.value)}
                      placeholder="e.g. A3 Poster, 10 × 12 × 4 in bag, or exact L × W × H"
                      className={inputCls}
                    />
                  </div>

                  {selectedProductId === 'banners' ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="bn-mat" className={labelCls}>
                          Banner Material
                        </label>
                        <select
                          id="bn-mat"
                          value={otBannerMaterialId}
                          onChange={(e) => {
                            const next = FLEX_MATERIALS.find((m) => m.id === e.target.value);
                            setOtBannerMaterialId(e.target.value);
                            if (next) setOtBannerGsm(next.gsmOptions[0]);
                          }}
                          className={inputCls}
                        >
                          {FLEX_MATERIALS.map((mat) => (
                            <option key={mat.id} value={mat.id}>
                              {mat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="bn-gsm" className={labelCls}>
                          Applicable GSM
                        </label>
                        <select
                          id="bn-gsm"
                          value={otBannerGsm}
                          onChange={(e) => setOtBannerGsm(e.target.value)}
                          className={`${inputCls} tabular-nums`}
                        >
                          {selectedBannerMaterial.gsmOptions.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="ot-paper" className={labelCls}>
                          Paper or Material
                        </label>
                        <select
                          id="ot-paper"
                          value={otPaperType}
                          onChange={(e) => {
                            const val = e.target.value;
                            setOtPaperType(val);
                            if (PAPER_MATERIALS[val]) {
                              setOtGsm(PAPER_MATERIALS[val].gsmOptions[0]);
                            } else {
                              const flexMatch = FLEX_MATERIALS.find((f) => f.name === val);
                              if (flexMatch) setOtBannerGsm(flexMatch.gsmOptions[0]);
                            }
                          }}
                          className={inputCls}
                        >
                          <optgroup label="Paper & Card Stocks">
                            {OTHER_PRODUCT_PAPER_OPTIONS[
                              selectedProductId as
                                | 'posters'
                                | 'paper-bags'
                                | 'packaging-boxes'
                                | 'custom-printing'
                            ].map((key) => (
                              <option key={key} value={key}>
                                {key}
                              </option>
                            ))}
                          </optgroup>
                          {selectedProductId === 'custom-printing' && (
                            <optgroup label="Flex & Outdoor Media">
                              {FLEX_MATERIALS.map((mat) => (
                                <option key={mat.id} value={mat.name}>
                                  {mat.name}
                                </option>
                              ))}
                            </optgroup>
                          )}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="ot-gsm" className={labelCls}>
                          GSM
                        </label>
                        {PAPER_MATERIALS[otPaperType] ? (
                          <select
                            id="ot-gsm"
                            value={otGsm}
                            onChange={(e) => setOtGsm(e.target.value)}
                            className={`${inputCls} tabular-nums`}
                          >
                            {PAPER_MATERIALS[otPaperType].gsmOptions.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <select
                            id="ot-gsm"
                            value={otBannerGsm}
                            onChange={(e) => setOtBannerGsm(e.target.value)}
                            className={`${inputCls} tabular-nums`}
                          >
                            {(
                              FLEX_MATERIALS.find((f) => f.name === otPaperType)?.gsmOptions ?? []
                            ).map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <span className={labelCls}>Printing Side</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Single Sided', 'Double Sided'] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setOtSides(s)}
                            className={toggleBtn(otSides === s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ot-finish" className={labelCls}>
                        Finishing
                      </label>
                      <select
                        id="ot-finish"
                        value={otFinish}
                        onChange={(e) => setOtFinish(e.target.value)}
                        className={inputCls}
                      >
                        {OTHER_PRODUCT_FINISHINGS[
                          selectedProductId as
                            | 'banners'
                            | 'posters'
                            | 'paper-bags'
                            | 'packaging-boxes'
                            | 'custom-printing'
                        ].map((fin) => (
                          <option key={fin} value={fin}>
                            {fin}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* Additional Instructions */}
              <div>
                <label htmlFor="order-instructions" className={labelCls}>
                  {selectedProductId === 'bill-books'
                    ? 'Printing Details & Numbering'
                    : 'Additional Instructions / Printing Requirements'}
                </label>
                <textarea
                  id="order-instructions"
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Include color notes, starting serial number, die-cut details, or special delivery notes..."
                  className={`${inputCls} resize-y`}
                />
              </div>

              {/* Artwork Uploader */}
              <ArtworkUploader
                id="order-artwork-upload"
                label="Artwork Upload (PDF, JPG, PNG)"
                value={artwork}
                onChange={setArtwork}
              />
            </div>

            {/* Customer Details Section */}
            <div className="pt-8 border-t border-white/10 space-y-5">
              <div>
                <h4 className="font-display text-lg font-bold text-white">Customer Information</h4>
                <p className="text-xs text-[#AAB4C5] mt-0.5">
                  Included in your formatted WhatsApp order confirmation.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cust-name" className={labelCls}>
                    Full Name <span className="text-[#00D9FF]">*</span>
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="cust-phone" className={labelCls}>
                    Phone Number <span className="text-[#00D9FF]">*</span>
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. 0300-1234567"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="cust-wa" className="text-sm font-medium text-white">
                      WhatsApp Number <span className="text-[#00D9FF]">*</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs text-[#AAB4C5] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsPhone}
                        onChange={(e) => setSameAsPhone(e.target.checked)}
                        className="accent-[#087BFF]"
                      />
                      Same as phone
                    </label>
                  </div>
                  <input
                    id="cust-wa"
                    type="tel"
                    required
                    disabled={sameAsPhone}
                    value={sameAsPhone ? phoneNumber : whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="e.g. 0311-6262420"
                    className={`${inputCls} ${
                      sameAsPhone ? 'opacity-60 cursor-not-allowed' : ''
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="cust-city" className={labelCls}>
                    City <span className="text-[#00D9FF]">*</span>
                  </label>
                  <input
                    id="cust-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Gujranwala"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cust-address" className={labelCls}>
                  Delivery Address{' '}
                  <span className="text-[#AAB4C5]/70 font-normal">(optional)</span>
                </label>
                <input
                  id="cust-address"
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Street, area, or shop address for delivery"
                  className={inputCls}
                />
              </div>
            </div>

            {errorMsg && (
              <div
                className="p-3.5 rounded-lg bg-red-500/10 border border-red-400/35 text-sm text-red-300 flex items-start gap-2"
                role="alert"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold tracking-wide text-white btn-glow rounded-lg cursor-pointer min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12]"
            >
              <MessageCircle className="w-5 h-5" />
              SUBMIT ORDER VIA WHATSAPP
            </button>

            <p className="text-xs text-[#AAB4C5] text-center">
              Direct WhatsApp:{' '}
              <span className="tabular-nums font-semibold text-white">{BRAND.whatsappDisplay}</span>{' '}
              · No prices are displayed online; quotes are confirmed after reviewing your artwork
              and specs.
            </p>
          </form>

          {/* Right Column: Live Order Summary with Animated Gradient Border */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-[92px] space-y-5">
            <div className="gradient-border-frame shadow-[0_20px_50px_-20px_rgba(8,123,255,0.45)]">
              <div className="bg-[#0D1424]/98 rounded-[13px] p-6 sm:p-7">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <p className="text-xs text-[#00D9FF] font-medium">Live Specification</p>
                    <h4 className="font-display text-xl font-bold text-white mt-0.5">
                      Order Summary
                    </h4>
                  </div>
                  <span className="tabular-nums text-xs text-[#AAB4C5]">
                    #{selectedProduct.index}
                  </span>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#AAB4C5] shrink-0">Product</dt>
                    <dd className="font-semibold text-white text-right">
                      {liveSummary.productName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#AAB4C5] shrink-0">Size</dt>
                    <dd className="tabular-nums text-white text-right">{liveSummary.size}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#AAB4C5] shrink-0">Quantity</dt>
                    <dd
                      className={`tabular-nums text-right ${
                        minQtyNotMet ? 'text-amber-300' : 'text-white'
                      }`}
                    >
                      {liveSummary.quantity || 'Not set'}
                      {minQtyNotMet && (
                        <span className="block text-[11px]">
                          Min required: {liveSummary.minQty.toLocaleString()}
                        </span>
                      )}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#AAB4C5] shrink-0">Material</dt>
                    <dd className="text-white text-right font-medium">{liveSummary.material}</dd>
                  </div>
                  {liveSummary.gsm && (
                    <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                      <dt className="text-[#AAB4C5] shrink-0">GSM</dt>
                      <dd className="tabular-nums text-[#00D9FF] font-semibold text-right">
                        {liveSummary.gsm}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#AAB4C5] shrink-0">Printing Side</dt>
                    <dd className="text-white text-right">{liveSummary.sides}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/8 pb-2.5">
                    <dt className="text-[#AAB4C5] shrink-0">Finishing</dt>
                    <dd className="text-white text-right">{liveSummary.finishing}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#AAB4C5] shrink-0">Artwork File</dt>
                    <dd className="text-white text-right truncate max-w-[180px]">
                      {artwork ? artwork.name : 'None uploaded'}
                    </dd>
                  </div>
                </dl>

                {fullName.trim() && (
                  <div className="mt-5 pt-4 border-t border-white/10 text-xs text-[#AAB4C5] space-y-1">
                    <p className="text-[#00D9FF] font-medium mb-1">Customer</p>
                    <p className="text-white font-medium">{fullName}</p>
                    {phoneNumber && <p className="tabular-nums">{phoneNumber}</p>}
                    {city && <p>{city}</p>}
                  </div>
                )}

                {orderMessage && (
                  <div className="mt-6 pt-5 border-t border-white/15 space-y-3 animate-fade-in-up">
                    <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#087BFF]/18 border border-[#00D9FF]/45">
                      <CheckCircle2 className="w-5 h-5 text-[#00D9FF] shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed text-white">
                        Order formatted and ready to send. Open WhatsApp below to deliver these
                        details directly to{' '}
                        <span className="tabular-nums font-semibold">{BRAND.whatsappDisplay}</span>.
                        {artwork && (
                          <span className="block mt-1 text-[#00D9FF]">
                            Attach &ldquo;{artwork.name}&rdquo; in the WhatsApp chat.
                          </span>
                        )}
                      </p>
                    </div>

                    <a
                      href={buildWhatsAppUrl(orderMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white btn-glow rounded-lg min-h-[46px]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Open WhatsApp Now
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium btn-dark-glass rounded-lg cursor-pointer min-h-[40px]"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copied ? 'Order Message Copied' : 'Copy Order Message'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Clean Paper & GSM Quick Reference (Separate from Business Cards) */}
            <div className="glass-card rounded-xl p-6">
              <h4 className="font-display text-base font-bold text-white">
                Paper &amp; Material Reference
              </h4>
              <p className="text-xs text-[#AAB4C5] mt-1 mb-4">
                Standard stocks used for flyers, brochures, bill books, posters, bags, and boxes
                (separate from Business Card materials).
              </p>
              <dl className="divide-y divide-white/8 text-xs">
                {Object.values(PAPER_MATERIALS).map((group) => (
                  <div
                    key={group.name}
                    className="py-2.5 flex items-baseline justify-between gap-3"
                  >
                    <dt className="font-semibold text-white shrink-0">{group.name}</dt>
                    <dd className="tabular-nums text-[#AAB4C5] text-right">
                      {group.gsmOptions.map((g) => g.replace(' GSM', '')).join(', ')} GSM
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Exact Business Card Specification Matrix */}
        <Reveal className="mt-14">
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Business Card Material &amp; GSM Specifications
                </h3>
                <p className="text-xs sm:text-sm text-[#AAB4C5] mt-0.5">
                  Standard Fixed Size:{' '}
                  <span className="tabular-nums font-semibold text-white">
                    {BUSINESS_CARD_FIXED_SIZE}
                  </span>{' '}
                  <span className="text-white/25 mx-1" aria-hidden="true">·</span> Minimum Order:{' '}
                  <span className="tabular-nums font-semibold text-white">1,000 cards</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChooseProductCard('business-cards')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#087BFF]/20 border border-[#087BFF]/45 hover:bg-[#087BFF] hover:border-[#00D9FF] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
              >
                Order Business Cards
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-[#080B12]/75 border-b border-white/10 text-xs font-semibold text-[#AAB4C5]">
                    <th className="py-3.5 px-6">#</th>
                    <th className="py-3.5 px-6">Material Category</th>
                    <th className="py-3.5 px-6">GSM</th>
                    <th className="py-3.5 px-6">Printing Side</th>
                    <th className="py-3.5 px-6">Surface Detail</th>
                    <th className="py-3.5 px-6 text-right">Select</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {BUSINESS_CARD_MATERIALS.map((card, idx) => {
                    const activeRow =
                      selectedProductId === 'business-cards' && bcMaterialId === card.id;
                    return (
                      <tr
                        key={card.id}
                        className={`transition-colors hover:bg-[#087BFF]/10 ${
                          activeRow ? 'bg-[#087BFF]/15' : ''
                        }`}
                      >
                        <td className="py-3.5 px-6 tabular-nums text-[#AAB4C5]/60">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-6 font-semibold text-white whitespace-nowrap">
                          {card.name}
                        </td>
                        <td className="py-3.5 px-6 tabular-nums font-semibold text-[#00D9FF] whitespace-nowrap">
                          {card.gsm}
                        </td>
                        <td className="py-3.5 px-6 text-[#AAB4C5] whitespace-nowrap">
                          {card.sidesMode === 'fixed-double'
                            ? 'Double Side'
                            : 'Single / Double Side'}
                        </td>
                        <td className="py-3.5 px-6 text-[#AAB4C5]">{card.finishNote}</td>
                        <td className="py-3.5 px-6 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setBcMaterialId(card.id);
                              setBcSides(card.defaultSides);
                              handleChooseProductCard('business-cards');
                            }}
                            className="text-xs font-semibold text-[#00D9FF] hover:text-white transition-colors cursor-pointer"
                          >
                            Choose
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

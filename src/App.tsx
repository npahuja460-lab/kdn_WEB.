import { useEffect, useState } from 'react';
import {
  Download,
  X,
  ArrowRight,
  HardHat,
  LampCeiling,
  Phone,
  MapPin,
  Menu,
} from 'lucide-react';
import {
  BANNER_ASSETS,
  DEFAULT_BANNER_CONFIG,
  FORMAT_SPECS,
  GALLERY_ITEMS,
  type BannerConfig,
  type GalleryItem,
} from './types/banner';
import { PromotionalBanner } from './components/PromotionalBanner';
import { StudioToolbar } from './components/StudioToolbar';
import { BookingModal } from './components/BookingModal';
import { BookingForm } from './components/BookingForm';
import { KdnLogo } from './components/KdnLogo';
import { buildPromotionalCaption, exportBannerAsPng } from './utils/exportBanner';

type GalleryFilter = 'all' | 'construction' | 'pvc';

export default function App() {
  const [config, setConfig] = useState<BannerConfig>(DEFAULT_BANNER_CONFIG);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [bookingService, setBookingService] = useState<'construction' | 'pvc' | 'both'>('both');
  const [isExporting, setIsExporting] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        setIsBookingOpen(false);
        setActiveGalleryItem(null);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateConfig = (patch: Partial<BannerConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_BANNER_CONFIG);
    setStatusMessage('Banner details reset to default.');
  };

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      await exportBannerAsPng(config);
      setStatusMessage(
        `Downloaded ${FORMAT_SPECS[config.format].dimensionsLabel} PNG banner.`
      );
    } catch {
      setStatusMessage('Could not export image. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyCaption = async () => {
    const text = buildPromotionalCaption(config);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCaption(true);
      setStatusMessage('Promotional caption copied to clipboard.');
      window.setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      setStatusMessage('Clipboard unavailable in this browser.');
    }
  };

  const openBooking = (service: 'construction' | 'pvc' | 'both' = 'both') => {
    setBookingService(service);
    setIsBookingOpen(true);
    setIsMobileMenuOpen(false);
  };

  const filteredGallery =
    galleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const isPortraitFormat = config.format === '4:5';
  const isSquareFormat = config.format === '1:1';
  const ownerDisplay = config.ownerName.trim() || 'SAGAR';
  const phoneDisplay = config.phoneNumber.trim();
  const cityDisplay = config.city.trim();

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-[#30343B]">
      {/* White Architectural Header — 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-40 border-b border-[#30343B]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
          <a
            href="#home"
            className="font-display whitespace-nowrap shrink-0 text-lg font-bold tracking-[0.14em] text-[#24364B]"
          >
            {config.companyName}
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#4F5561] md:flex">
            <a
              href="#home"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#24364B]"
            >
              Banner
            </a>
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#24364B]"
            >
              Services
            </a>
            <a
              href="#gallery"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#24364B]"
            >
              Gallery
            </a>
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#24364B]"
            >
              About
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#24364B]"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking('both')}
              className="btn-navy-primary hidden whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-bold md:inline-flex"
            >
              Book Project
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#30343B]/15 text-[#24364B] md:hidden"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="border-t border-[#30343B]/10 bg-white px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-[#30343B]">
              <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>
                Banner
              </a>
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>
                Gallery
              </a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </a>
              <button
                type="button"
                onClick={() => openBooking('both')}
                className="btn-navy-primary mt-2 rounded-lg px-4 py-2.5 text-center text-xs font-bold"
              >
                Book Your Construction Project
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Warm Off-White Hero & Interactive Promotional Banner Studio */}
        <section id="home" className="bg-[#F8F7F3] pt-10 pb-14 lg:pt-14 lg:pb-18">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="no-print mx-auto mb-10 max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A68641] uppercase">
                Owner &amp; Director: {ownerDisplay}
                {cityDisplay ? ` · ${cityDisplay}` : ''}
              </p>
              <h1
                className="font-display mt-3 font-bold tracking-[0.04em] text-[#24364B]"
                style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)', lineHeight: 1.12, textWrap: 'balance' }}
              >
                {config.tagline}
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#525863]">
                {config.companyName} delivers Complete Building Construction and PVC Interior &amp;
                Home Finishing with honest site execution and clean modern design.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openBooking('both')}
                  className="btn-navy-primary inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold"
                >
                  Book Your Construction Project
                  <ArrowRight className="h-4 w-4 text-[#DFC78B]" />
                </button>
                <a
                  href="#services"
                  className="btn-light-secondary inline-flex items-center rounded-lg px-6 py-3 text-sm font-semibold"
                >
                  Explore Our Services
                </a>
              </div>

              {statusMessage && (
                <p
                  className="mt-4 text-xs font-semibold text-[#24364B]"
                  role="status"
                >
                  {statusMessage}
                </p>
              )}
            </div>

            {/* Banner Showcase Canvas */}
            <div
              className={`print-banner-root mx-auto transition-all duration-200 ${
                isPortraitFormat
                  ? 'max-w-[540px]'
                  : isSquareFormat
                    ? 'max-w-[660px]'
                    : 'w-full'
              }`}
            >
              <PromotionalBanner
                config={config}
                onBookClick={() => openBooking('both')}
              />
            </div>

            {/* Studio Control Toolbar */}
            <div className="mt-6">
              <StudioToolbar
                config={config}
                isCustomizeOpen={isCustomizeOpen}
                copiedCaption={copiedCaption}
                isExporting={isExporting}
                onChange={updateConfig}
                onReset={resetConfig}
                onToggleCustomize={() => setIsCustomizeOpen((prev) => !prev)}
                onOpenFullscreen={() => setIsFullscreen(true)}
                onCopyCaption={handleCopyCaption}
                onPrint={() => window.print()}
                onDownload={handleDownload}
              />
            </div>
          </div>
        </section>

        {/* Services Section — Warm Off-White Canvas, White Elevated Rounded Cards */}
        <section id="services" className="no-print border-t border-[#30343B]/8 bg-[#F8F7F3] py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A68641] uppercase">
                Our Core Services
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[0.03em] text-[#24364B] sm:text-3xl">
                Built With Strength. Finished With Care.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525863]">
                {config.companyName} focuses exclusively on two essential home services, managed
                end-to-end under the direction of {ownerDisplay}.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
              {/* Service 1: Complete Building Construction */}
              <article className="card-elevated flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5D9]">
                  <img
                    src={BANNER_ASSETS.constructionWide}
                    alt="Indian residential building under construction with skilled workers in safety helmets, red brickwork, and plain cement bags"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#A68641]">
                      <HardHat className="h-4 w-4" strokeWidth={1.8} />
                      <span>01. Construction Division</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold text-[#24364B] sm:text-2xl">
                      Complete Building Construction
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525863] sm:text-base">
                      Dependable house and residential building construction using skilled masons,
                      proper brick-and-cement work, and transparent site supervision.
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#30343B]/10 pt-5 text-sm font-medium text-[#30343B]">
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A45B]" aria-hidden="true" />
                        Complete House Construction
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A45B]" aria-hidden="true" />
                        Labour &amp; Material Contracts
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A45B]" aria-hidden="true" />
                        RCC Columns, Slab &amp; Brickwork Execution
                      </li>
                    </ul>
                  </div>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => openBooking('construction')}
                      className="btn-navy-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold"
                    >
                      Book Your Construction Project
                      <ArrowRight className="h-3.5 w-3.5 text-[#DFC78B]" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Service 2: PVC Interior & Home Finishing */}
              <article className="card-elevated flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5D9]">
                  <img
                    src={BANNER_ASSETS.pvcWide}
                    alt="Light and modern Indian living room featuring geometric PVC ceiling panels, warm LED cove lighting, and decorative fluted wall paneling"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#A68641]">
                      <LampCeiling className="h-4 w-4" strokeWidth={1.8} />
                      <span>02. Interior Division</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold text-[#24364B] sm:text-2xl">
                      PVC Interior &amp; Home Finishing
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525863] sm:text-base">
                      Clean, modern, moisture-resistant PVC ceiling systems, decorative fluted wall
                      panels, and warm ambient lighting for refined living spaces.
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#30343B]/10 pt-5 text-sm font-medium text-[#30343B]">
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A45B]" aria-hidden="true" />
                        Premium PVC Ceiling &amp; Wall Designs
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A45B]" aria-hidden="true" />
                        Complete Home Finishing
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A45B]" aria-hidden="true" />
                        Cove Lighting &amp; Living Room Feature Walls
                      </li>
                    </ul>
                  </div>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => openBooking('pvc')}
                      className="btn-navy-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold"
                    >
                      Book PVC Interior Consultation
                      <ArrowRight className="h-3.5 w-3.5 text-[#DFC78B]" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Project Gallery Section — Crisp White Surface */}
        <section id="gallery" className="no-print border-t border-[#30343B]/8 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A68641] uppercase">
                  Project Gallery
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-[0.03em] text-[#24364B] sm:text-3xl">
                  Craftsmanship in Detail
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1EDE3] p-1">
                {[
                  { id: 'all' as const, label: 'All Work' },
                  { id: 'construction' as const, label: 'Building Construction' },
                  { id: 'pvc' as const, label: 'PVC Interior' },
                ].map((tab) => {
                  const active = galleryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setGalleryFilter(tab.id)}
                      className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#24364B] text-white shadow-sm'
                          : 'text-[#30343B] hover:bg-white/75'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveGalleryItem(item)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#30343B]/10 bg-[#F8F7F3] text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(36,54,75,0.1)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE5D9]">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-semibold text-[#A68641]">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-[#24364B]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C626E]">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* About Us & Owner Section — Warm Soft Cream + Deep Navy Contrast Card */}
        <section id="about" className="no-print border-t border-[#30343B]/8 bg-[#F1EDE3] py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A68641] uppercase">
                  About {config.companyName}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-[0.03em] text-[#24364B] sm:text-3xl">
                  Direct Accountability From First Brick to Final Finish
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3F4550]">
                  At {config.companyName}, every home is built as a long-term commitment. By pairing
                  complete structural building construction with modern PVC ceiling and wall
                  finishing under one roof, homeowners work with a single responsible team from
                  start to handover.
                </p>
                <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#24364B]/12 pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#24364B]">
                      Clear Construction Process
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#525863]">
                      Labour and material contracts executed with disciplined brickwork, cement
                      quality, and regular site oversight.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#24364B]">Modern Interior Finishing</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#525863]">
                      Bright, clean PVC ceilings, fluted feature walls, and recessed lighting that
                      complete every living space neatly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Owner Feature Block — Deep Navy Contrast Card */}
              <div className="overflow-hidden rounded-2xl bg-[#24364B] text-white shadow-[0_24px_60px_rgba(36,54,75,0.2)]">
                <div className="grid grid-cols-1 items-end sm:grid-cols-[0.88fr_1.12fr]">
                  <div className="relative flex h-72 items-end justify-center bg-[radial-gradient(ellipse_at_50%_58%,#334A65_0%,#24364B_65%,#1B2939_100%)] px-3 pt-4 sm:h-80">
                    <img
                      src={BANNER_ASSETS.ownerPortrait}
                      alt="SAGAR — Founder & Director, KDN CRAFT"
                      referrerPolicy="no-referrer"
                      className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.3)]"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#DFC78B] uppercase">
                      Owner &amp; Director
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-bold tracking-[0.1em] text-white sm:text-3xl">
                      {ownerDisplay}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#DCE2E8]">
                      {config.ownerRole}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#DCE2E8]/90">
                      Personally oversees project planning, residential building execution, and PVC
                      interior finishing standards for every {config.companyName} client.
                    </p>
                    <div className="mt-5 h-[1px] w-14 bg-[#C5A45B]" aria-hidden="true" />
                    <p className="mt-4 text-xs font-medium text-[#DFC78B]">
                      {config.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking & Contact Section — Deep Navy Blue Band with White Text */}
        <section id="contact" className="no-print bg-[#24364B] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#DFC78B] uppercase">
                  Start Your Project
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-[0.04em] text-white sm:text-3xl">
                  Book Your Construction Project
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#DCE2E8] sm:text-base">
                  Share your plot location, floor plan requirements, or PVC ceiling &amp; wall
                  interior ideas. Our team led by {ownerDisplay} will get in touch to discuss next
                  steps.
                </p>

                <div className="mt-8 space-y-4 border-t border-white/12 pt-6 text-sm text-[#DCE2E8]">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C5A45B]" />
                    <span className="tabular-nums">
                      {phoneDisplay || 'Add your mobile number inside Customize toolbar'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C5A45B]" />
                    <span>{cityDisplay || 'Complete Building Construction & PVC Interior Service Area'}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 text-[#30343B] shadow-[0_24px_56px_rgba(11,19,29,0.3)] sm:p-8">
                <BookingForm
                  initialService={bookingService}
                  phoneNumber={config.phoneNumber}
                  submitLabel="Book Your Construction Project"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Elegant Charcoal Footer with Subtle Muted Gold Highlights */}
      <footer className="no-print border-t border-[#C5A45B]/25 bg-[#30343B] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <KdnLogo variant="light" className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-display text-base font-bold tracking-[0.14em] text-white">
                  {config.companyName}
                </p>
                <p className="mt-0.5 text-xs text-[#DFC78B]">
                  Owner &amp; Director: {ownerDisplay} · {config.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#D6D8DC]">
              <a href="#home" className="transition-colors hover:text-[#DFC78B]">
                Banner
              </a>
              <a href="#services" className="transition-colors hover:text-[#DFC78B]">
                Services
              </a>
              <a href="#gallery" className="transition-colors hover:text-[#DFC78B]">
                Gallery
              </a>
              <a href="#about" className="transition-colors hover:text-[#DFC78B]">
                About
              </a>
              <a href="#contact" className="transition-colors hover:text-[#DFC78B]">
                Contact
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/12 pt-6 text-xs text-[#B9BDC4] sm:flex-row">
            <p>© {new Date().getFullYear()} {config.companyName}. All rights reserved.</p>
            <p>Complete Building Construction · PVC Interior &amp; Home Finishing</p>
          </div>
        </div>
      </footer>

      {/* Fullscreen Lightbox Banner Preview */}
      {isFullscreen && (
        <div
          className="no-print fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1B2939]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen banner preview"
          onClick={() => setIsFullscreen(false)}
        >
          <div className="mb-4 flex w-full max-w-[1600px] items-center justify-between">
            <span className="text-xs font-medium text-[#DCE2E8]">
              {config.companyName} · {FORMAT_SPECS[config.format].label} (
              <span className="tabular-nums">{FORMAT_SPECS[config.format].dimensionsLabel}</span>)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload();
                }}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C5A45B]/60 bg-white px-3.5 py-2 text-xs font-bold text-[#24364B] hover:bg-[#F8F7F3]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="Close fullscreen preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 text-white hover:border-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className={`w-full ${
              isPortraitFormat
                ? 'max-w-[620px]'
                : isSquareFormat
                  ? 'max-w-[740px]'
                  : 'max-w-[1520px]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <PromotionalBanner
              config={config}
              onBookClick={() => {
                setIsFullscreen(false);
                openBooking('both');
              }}
            />
          </div>
        </div>
      )}

      {/* Gallery Image Lightbox */}
      {activeGalleryItem && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1B2939]/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeGalleryItem.title}
          onClick={() => setActiveGalleryItem(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#F1EDE3]">
              <img
                src={activeGalleryItem.image}
                alt={activeGalleryItem.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveGalleryItem(null)}
                aria-label="Close gallery image"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-[#24364B] shadow-md hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#A68641]">
                  {activeGalleryItem.categoryLabel}
                </p>
                <h3 className="font-display mt-1 text-lg font-bold text-[#24364B]">
                  {activeGalleryItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#525863]">{activeGalleryItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const svc = activeGalleryItem.category;
                  setActiveGalleryItem(null);
                  openBooking(svc);
                }}
                className="btn-navy-primary whitespace-nowrap shrink-0 rounded-lg px-5 py-2.5 text-xs font-bold"
              >
                Request Similar Work
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        initialService={bookingService}
        phoneNumber={config.phoneNumber}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}

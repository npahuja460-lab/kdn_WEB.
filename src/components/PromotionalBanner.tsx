import { useState } from 'react';
import { Phone, ArrowUpRight, HardHat, LampCeiling, User } from 'lucide-react';
import {
  BANNER_ASSETS,
  BANNER_SERVICES,
  FORMAT_SPECS,
  type BannerConfig,
} from '../types/banner';
import { KdnLogo } from './KdnLogo';

interface PromotionalBannerProps {
  config: BannerConfig;
  onBookClick: () => void;
  className?: string;
}

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon: 'construction' | 'interior' | 'owner';
  fallbackLabel: string;
}

function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon,
  fallbackLabel,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F1EDE3] p-4 text-center">
        {fallbackIcon === 'construction' && (
          <HardHat className="mb-2 h-8 w-8 text-[#24364B]/60" strokeWidth={1.5} />
        )}
        {fallbackIcon === 'interior' && (
          <LampCeiling className="mb-2 h-8 w-8 text-[#24364B]/60" strokeWidth={1.5} />
        )}
        {fallbackIcon === 'owner' && (
          <User className="mb-2 h-8 w-8 text-[#24364B]/60" strokeWidth={1.5} />
        )}
        <span className="text-[11px] font-medium text-[#30343B]/70">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function PromotionalBanner({
  config,
  onBookClick,
  className = '',
}: PromotionalBannerProps) {
  const spec = FORMAT_SPECS[config.format];
  const isWide = config.format === '16:9' || config.format === '21:9';
  const isSquare = config.format === '1:1';
  const isLight = config.theme === 'light';

  const outerClass = isLight
    ? 'bg-[#FFFFFF] text-[#30343B] border-[#30343B]/10'
    : 'bg-[#24364B] text-white border-[#C5A45B]/25';

  const headerClass = isLight
    ? 'bg-[#FFFFFF] border-[#24364B]/10'
    : 'bg-[#1D2D3F] border-white/12';

  const serviceBandClass = isLight
    ? 'bg-[#F1EDE3] border-[#24364B]/10'
    : 'bg-[#1E2E40] border-white/12';

  const footerClass = isLight
    ? 'bg-[#24364B] text-white border-[#C5A45B]/35'
    : 'bg-[#182534] text-white border-[#C5A45B]/35';

  const headingColor = isLight ? 'text-[#24364B]' : 'text-white';
  const mutedTextColor = isLight ? 'text-[#525863]' : 'text-[#DCE2E8]';
  const ownerBackdropGradient = isLight
    ? 'bg-[radial-gradient(ellipse_at_50%_58%,#E5DFD2_0%,#D9D2C4_55%,#C9C2B3_100%)]'
    : 'bg-[radial-gradient(ellipse_at_50%_58%,#334A65_0%,#24364B_60%,#192635_100%)]';

  const phoneDisplay = config.phoneNumber.trim();
  const cityDisplay = config.city.trim();
  const ownerDisplay = config.ownerName.trim() || 'SAGAR';

  return (
    <div
      style={{ containerType: 'inline-size' }}
      className={`relative w-full overflow-hidden rounded-2xl border shadow-[0_24px_60px_rgba(36,54,75,0.14)] select-none ${spec.aspectClass} ${outerClass} ${className}`}
    >
      {/* Optional minimal corner accents */}
      {config.showCornerFrame && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[1.2cqw] left-[1.2cqw] z-30 h-[2cqw] w-[2cqw] border-t-[0.16cqw] border-l-[0.16cqw] border-[#C5A45B]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[1.2cqw] right-[1.2cqw] z-30 h-[2cqw] w-[2cqw] border-t-[0.16cqw] border-r-[0.16cqw] border-[#C5A45B]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[1.2cqw] left-[1.2cqw] z-30 h-[2cqw] w-[2cqw] border-b-[0.16cqw] border-l-[0.16cqw] border-[#C5A45B]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[1.2cqw] bottom-[1.2cqw] z-30 h-[2cqw] w-[2cqw] border-r-[0.16cqw] border-b-[0.16cqw] border-[#C5A45B]/80"
          />
        </>
      )}

      {isWide ? (
        <div className="flex h-full w-full flex-col">
          {/* Header */}
          <div
            className={`relative z-20 flex h-[17.5%] shrink-0 items-center justify-between border-b px-[3.2cqw] ${headerClass}`}
          >
            <div className="flex items-center gap-[1.4cqw]">
              <KdnLogo
                variant={isLight ? 'navy' : 'light'}
                className="h-[4.5cqw] w-[4.5cqw] shrink-0"
              />
              <div className="flex flex-col justify-center">
                <h2
                  className={`font-display leading-none font-bold tracking-[0.12em] ${headingColor}`}
                  style={{ fontSize: config.format === '21:9' ? '2.65cqw' : '3cqw' }}
                >
                  {config.companyName}
                </h2>
                <p
                  className={`mt-[0.35cqw] font-medium tracking-[0.04em] ${mutedTextColor}`}
                  style={{ fontSize: config.format === '21:9' ? '0.98cqw' : '1.08cqw' }}
                >
                  {config.parentCompany}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end justify-center text-right">
              <div className="flex items-center gap-[0.8cqw]">
                <span className="h-[0.14cqw] w-[2.4cqw] bg-[#C5A45B]" aria-hidden="true" />
                <p
                  className={`font-bold tracking-[0.06em] ${isLight ? 'text-[#24364B]' : 'text-[#DFC78B]'}`}
                  style={{ fontSize: config.format === '21:9' ? '1.08cqw' : '1.18cqw' }}
                >
                  {config.tagline}
                </p>
              </div>
              <p
                className={`mt-[0.3cqw] font-medium tracking-[0.08em] uppercase ${mutedTextColor}`}
                style={{ fontSize: config.format === '21:9' ? '0.78cqw' : '0.84cqw' }}
              >
                {cityDisplay
                  ? `Building Construction · PVC Interior · ${cityDisplay}`
                  : 'Complete Building Construction · PVC Interior & Home Finishing'}
              </p>
            </div>
          </div>

          {/* 3-Panel Visual Stage */}
          <div className="relative grid min-h-0 flex-1 grid-cols-[1.06fr_1.06fr_0.88fr] overflow-hidden">
            {/* LEFT: Building Construction */}
            <div className="relative h-full w-full overflow-hidden bg-[#E9E4D8]">
              <ResilientImage
                src={BANNER_ASSETS.constructionPanel}
                alt="Bright daylight Indian residential construction site with workers in safety helmets laying red bricks and cement"
                fallbackIcon="construction"
                fallbackLabel="Complete Building Construction"
                className="h-full w-full object-cover object-[50%_62%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B2939]/78 via-transparent to-transparent"
              />
              {config.showPanelLabels && (
                <div className="pointer-events-none absolute right-[1.4cqw] bottom-[1.25cqw] left-[1.6cqw] z-10 flex flex-col">
                  <span
                    className="font-semibold tracking-[0.12em] text-[#DFC78B] uppercase"
                    style={{ fontSize: '0.76cqw' }}
                  >
                    01 · Complete Building Construction
                  </span>
                  <span
                    className="mt-[0.15cqw] font-bold tracking-[0.02em] text-white"
                    style={{ fontSize: '1.16cqw' }}
                  >
                    Brickwork, Cement &amp; RCC Structure
                  </span>
                </div>
              )}
            </div>

            {/* MIDDLE: PVC Interior & Home Finishing */}
            <div className="relative h-full w-full overflow-hidden bg-[#EAE6DC]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[0.18cqw] bg-white/80"
              />
              <ResilientImage
                src={BANNER_ASSETS.pvcPanel}
                alt="Light and modern Indian living room with designer PVC ceiling, warm LED cove lighting, and decorative PVC wall panels"
                fallbackIcon="interior"
                fallbackLabel="PVC Interior & Home Finishing"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B2939]/76 via-transparent to-transparent"
              />
              {config.showPanelLabels && (
                <div className="pointer-events-none absolute right-[1.4cqw] bottom-[1.25cqw] left-[1.6cqw] z-10 flex flex-col">
                  <span
                    className="font-semibold tracking-[0.12em] text-[#DFC78B] uppercase"
                    style={{ fontSize: '0.76cqw' }}
                  >
                    02 · PVC Interior &amp; Home Finishing
                  </span>
                  <span
                    className="mt-[0.15cqw] font-bold tracking-[0.02em] text-white"
                    style={{ fontSize: '1.16cqw' }}
                  >
                    Modern Ceiling &amp; Wall Panels
                  </span>
                </div>
              )}
            </div>

            {/* RIGHT: Owner Portrait (SAGAR) */}
            <div className={`relative h-full w-full overflow-hidden ${ownerBackdropGradient}`}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[0.18cqw] bg-white/80"
              />
              <div className="relative z-10 flex h-full w-full items-end justify-center px-[0.8cqw] pt-[1.2cqw]">
                <ResilientImage
                  src={BANNER_ASSETS.ownerPortrait}
                  alt="SAGAR, Founder and Director of KDN CRAFT"
                  fallbackIcon="owner"
                  fallbackLabel="SAGAR — Owner & Director"
                  className="h-[97%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(27,41,57,0.28)]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[28%] bg-gradient-to-t from-[#24364B]/92 via-[#24364B]/48 to-transparent"
              />
              <div className="pointer-events-none absolute right-[1.2cqw] bottom-[1.25cqw] left-[1.2cqw] z-30 flex flex-col items-center text-center">
                <span
                  className="font-display font-bold tracking-[0.14em] text-white uppercase"
                  style={{ fontSize: '1.02cqw' }}
                >
                  {ownerDisplay}
                </span>
                <span
                  className="mt-[0.12cqw] font-medium tracking-[0.06em] text-[#DFC78B]"
                  style={{ fontSize: '0.72cqw' }}
                >
                  {config.ownerRole}
                </span>
              </div>
            </div>
          </div>

          {/* Services Bar */}
          <div
            className={`relative z-20 flex h-[9.5%] shrink-0 flex-col items-center justify-center border-t px-[2.5cqw] ${serviceBandClass}`}
          >
            <div className="flex items-center gap-[1.1cqw]">
              <span
                className={`h-[0.12cqw] w-[2.8cqw] ${isLight ? 'bg-[#C5A45B]' : 'bg-[#C5A45B]/70'}`}
                aria-hidden="true"
              />
              <p
                className={`font-display font-bold tracking-[0.16em] uppercase ${headingColor}`}
                style={{ fontSize: config.format === '21:9' ? '1.08cqw' : '1.16cqw' }}
              >
                Complete Building Construction{' '}
                <span className="mx-[0.45cqw] text-[#C5A45B]">|</span> PVC Interior &amp; Home
                Finishing
              </p>
              <span
                className={`h-[0.12cqw] w-[2.8cqw] ${isLight ? 'bg-[#C5A45B]' : 'bg-[#C5A45B]/70'}`}
                aria-hidden="true"
              />
            </div>

            <div
              className={`mt-[0.38cqw] flex flex-wrap items-center justify-center gap-x-[1.1cqw] gap-y-[0.15cqw] font-medium ${mutedTextColor}`}
              style={{ fontSize: config.format === '21:9' ? '0.84cqw' : '0.9cqw' }}
            >
              {BANNER_SERVICES.map((service, idx) => (
                <span key={service} className="inline-flex items-center whitespace-nowrap">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mr-[1.1cqw] inline-block h-[0.36cqw] w-[0.36cqw] rotate-45 bg-[#C5A45B]"
                    />
                  )}
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Navy CTA Strip */}
          <div
            className={`relative z-20 flex h-[11.5%] shrink-0 items-center justify-between border-t px-[3.2cqw] ${footerClass}`}
          >
            <p
              className="font-display font-bold tracking-[0.12em] text-white uppercase"
              style={{ fontSize: config.format === '21:9' ? '1.18cqw' : '1.28cqw' }}
            >
              {config.closingLine}
            </p>

            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex shrink-0 items-center gap-[0.65cqw] rounded-md border border-[#C5A45B]/65 bg-white px-[1.5cqw] py-[0.62cqw] font-bold tracking-[0.03em] text-[#24364B] transition-all duration-150 hover:border-[#C5A45B] hover:bg-[#F8F7F3]"
              style={{ fontSize: config.format === '21:9' ? '0.86cqw' : '0.94cqw' }}
            >
              <Phone className="h-[1.1cqw] w-[1.1cqw] shrink-0 text-[#C5A45B]" strokeWidth={2.2} />
              <span className="whitespace-nowrap">
                {phoneDisplay ? `${phoneDisplay}  |  Book Project` : config.ctaLabel}
              </span>
              <ArrowUpRight className="h-[1.05cqw] w-[1.05cqw] shrink-0 text-[#24364B] transition-transform duration-150 group-hover:translate-x-[0.12cqw] group-hover:-translate-y-[0.12cqw]" />
            </button>
          </div>
        </div>
      ) : (
        /* 4:5 Social Poster & 1:1 Square Ad */
        <div className="flex h-full w-full flex-col">
          <div
            className={`relative z-20 flex shrink-0 flex-col items-center justify-center border-b px-[4cqw] text-center ${headerClass} ${
              isSquare ? 'h-[19%]' : 'h-[18%]'
            }`}
          >
            <div className="flex items-center gap-[2cqw]">
              <KdnLogo
                variant={isLight ? 'navy' : 'light'}
                className={`${isSquare ? 'h-[5.8cqw] w-[5.8cqw]' : 'h-[6.8cqw] w-[6.8cqw]'} shrink-0`}
              />
              <div className="flex flex-col items-start text-left">
                <h2
                  className={`font-display leading-none font-bold tracking-[0.12em] ${headingColor}`}
                  style={{ fontSize: isSquare ? '4.5cqw' : '5.2cqw' }}
                >
                  {config.companyName}
                </h2>
                <p
                  className={`mt-[0.45cqw] font-medium ${mutedTextColor}`}
                  style={{ fontSize: isSquare ? '1.7cqw' : '1.9cqw' }}
                >
                  {config.parentCompany}
                </p>
              </div>
            </div>
            <div className="mt-[1.2cqw] flex items-center gap-[1.4cqw]">
              <span className="h-[0.16cqw] w-[3.8cqw] bg-[#C5A45B]" aria-hidden="true" />
              <p
                className={`font-bold tracking-[0.06em] ${isLight ? 'text-[#24364B]' : 'text-[#DFC78B]'}`}
                style={{ fontSize: isSquare ? '1.65cqw' : '1.85cqw' }}
              >
                {config.tagline}
              </p>
              <span className="h-[0.16cqw] w-[3.8cqw] bg-[#C5A45B]" aria-hidden="true" />
            </div>
          </div>

          <div className={`grid min-h-0 w-full grid-cols-2 overflow-hidden ${isSquare ? 'h-[36%]' : 'h-[37%]'}`}>
            <div className="relative h-full w-full overflow-hidden bg-[#E9E4D8]">
              <ResilientImage
                src={BANNER_ASSETS.constructionPanel}
                alt="Indian building construction site"
                fallbackIcon="construction"
                fallbackLabel="Building Construction"
                className="h-full w-full object-cover object-[50%_62%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B2939]/78 via-transparent to-transparent"
              />
              {config.showPanelLabels && (
                <div className="pointer-events-none absolute right-[2cqw] bottom-[1.5cqw] left-[2.2cqw]">
                  <p
                    className="font-semibold tracking-[0.1em] text-[#DFC78B] uppercase"
                    style={{ fontSize: '1.3cqw' }}
                  >
                    Building Construction
                  </p>
                </div>
              )}
            </div>

            <div className="relative h-full w-full overflow-hidden bg-[#EAE6DC]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[0.22cqw] bg-white/80"
              />
              <ResilientImage
                src={BANNER_ASSETS.pvcPanel}
                alt="Modern PVC ceiling and interior design"
                fallbackIcon="interior"
                fallbackLabel="PVC Interior"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B2939]/76 via-transparent to-transparent"
              />
              {config.showPanelLabels && (
                <div className="pointer-events-none absolute right-[2cqw] bottom-[1.5cqw] left-[2.2cqw]">
                  <p
                    className="font-semibold tracking-[0.1em] text-[#DFC78B] uppercase"
                    style={{ fontSize: '1.3cqw' }}
                  >
                    PVC Interior &amp; Finishing
                  </p>
                </div>
              )}
            </div>
          </div>

          <div
            className={`relative grid min-h-0 flex-1 grid-cols-[1.14fr_0.86fr] overflow-hidden border-t ${serviceBandClass}`}
          >
            <div className="flex flex-col justify-center px-[4cqw] py-[2cqw]">
              <p
                className={`font-display font-bold tracking-[0.12em] uppercase ${headingColor}`}
                style={{ fontSize: isSquare ? '1.85cqw' : '2.15cqw' }}
              >
                Our Core Services
              </p>
              <ul className="mt-[1.8cqw] flex flex-col gap-[1.15cqw]">
                {BANNER_SERVICES.map((service) => (
                  <li
                    key={service}
                    className={`flex items-center gap-[1.2cqw] font-semibold ${
                      isLight ? 'text-[#30343B]' : 'text-white'
                    }`}
                    style={{ fontSize: isSquare ? '1.7cqw' : '2cqw' }}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-[0.75cqw] w-[0.75cqw] shrink-0 rotate-45 bg-[#C5A45B]"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
              {cityDisplay && (
                <p
                  className={`mt-[1.6cqw] font-medium tracking-[0.06em] uppercase ${mutedTextColor}`}
                  style={{ fontSize: isSquare ? '1.3cqw' : '1.5cqw' }}
                >
                  Serving {cityDisplay}
                </p>
              )}
            </div>

            <div className={`relative h-full w-full overflow-hidden ${ownerBackdropGradient}`}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[0.22cqw] bg-white/80"
              />
              <div className="relative z-10 flex h-full w-full items-end justify-center pt-[1.4cqw]">
                <ResilientImage
                  src={BANNER_ASSETS.ownerPortrait}
                  alt="SAGAR, Founder and Director of KDN CRAFT"
                  fallbackIcon="owner"
                  fallbackLabel="SAGAR"
                  className="h-[96%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_22px_rgba(27,41,57,0.28)]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[28%] bg-gradient-to-t from-[#24364B]/92 via-[#24364B]/48 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-[1.5cqw] bottom-[1.4cqw] z-30 text-center">
                <p
                  className="font-display font-bold tracking-[0.12em] text-white uppercase"
                  style={{ fontSize: isSquare ? '1.55cqw' : '1.8cqw' }}
                >
                  {ownerDisplay}
                </p>
                <p
                  className="font-medium tracking-[0.06em] text-[#DFC78B]"
                  style={{ fontSize: isSquare ? '1.08cqw' : '1.2cqw' }}
                >
                  {config.ownerRole}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`relative z-20 flex shrink-0 flex-col items-center justify-center gap-[1.1cqw] border-t px-[3.5cqw] text-center ${footerClass} ${
              isSquare ? 'h-[15%]' : 'h-[14.5%]'
            }`}
          >
            <p
              className="font-display font-bold tracking-[0.12em] text-white uppercase"
              style={{ fontSize: isSquare ? '2cqw' : '2.25cqw' }}
            >
              {config.closingLine}
            </p>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-[1.1cqw] rounded-md border border-[#C5A45B]/65 bg-white px-[3cqw] py-[1cqw] font-bold tracking-[0.03em] text-[#24364B] transition-colors hover:bg-[#F8F7F3]"
              style={{ fontSize: isSquare ? '1.65cqw' : '1.85cqw' }}
            >
              <Phone className="h-[1.9cqw] w-[1.9cqw] shrink-0 text-[#C5A45B]" strokeWidth={2.2} />
              <span className="whitespace-nowrap">
                {phoneDisplay ? `${phoneDisplay}  |  Book Project` : config.ctaLabel}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import {
  Maximize2,
  Copy,
  Check,
  SlidersHorizontal,
  Printer,
  RotateCcw,
  Download,
  Loader2,
} from 'lucide-react';
import {
  FORMAT_SPECS,
  type BannerConfig,
  type BannerFormat,
  type BannerTheme,
} from '../types/banner';

interface StudioToolbarProps {
  config: BannerConfig;
  isCustomizeOpen: boolean;
  copiedCaption: boolean;
  isExporting: boolean;
  onChange: (patch: Partial<BannerConfig>) => void;
  onReset: () => void;
  onToggleCustomize: () => void;
  onOpenFullscreen: () => void;
  onCopyCaption: () => void;
  onPrint: () => void;
  onDownload: () => void;
}

const FORMAT_ORDER: BannerFormat[] = ['16:9', '21:9', '4:5', '1:1'];

export function StudioToolbar({
  config,
  isCustomizeOpen,
  copiedCaption,
  isExporting,
  onChange,
  onReset,
  onToggleCustomize,
  onOpenFullscreen,
  onCopyCaption,
  onPrint,
  onDownload,
}: StudioToolbarProps) {
  return (
    <div className="no-print card-elevated rounded-2xl">
      <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between lg:px-5">
        {/* Format Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-[#5C626E]">Format</span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1EDE3] p-1">
            {FORMAT_ORDER.map((fmt) => {
              const spec = FORMAT_SPECS[fmt];
              const active = config.format === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => onChange({ format: fmt })}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#24364B] text-white shadow-sm'
                      : 'text-[#30343B] hover:bg-white/70'
                  }`}
                >
                  {spec.label} <span className="tabular-nums opacity-75">{fmt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme + Utility Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-[#F1EDE3] p-1">
            {(['light', 'navy'] as BannerTheme[]).map((themeKey) => {
              const active = config.theme === themeKey;
              return (
                <button
                  key={themeKey}
                  type="button"
                  onClick={() => onChange({ theme: themeKey })}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-white text-[#24364B] shadow-sm'
                      : 'text-[#525863] hover:text-[#24364B]'
                  }`}
                >
                  {themeKey === 'light' ? 'Cream & Navy' : 'Navy & Gold'}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleCustomize}
            className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
              isCustomizeOpen
                ? 'border-[#C5A45B] bg-[#F1EDE3] text-[#24364B]'
                : 'border-[#30343B]/15 bg-white text-[#30343B] hover:border-[#C5A45B] hover:bg-[#F8F7F3]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Customize
          </button>

          <button
            type="button"
            onClick={onCopyCaption}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#30343B] transition-colors duration-150 hover:border-[#C5A45B] hover:bg-[#F8F7F3]"
          >
            {copiedCaption ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#A68641]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Caption
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#30343B] transition-colors duration-150 hover:border-[#C5A45B] hover:bg-[#F8F7F3]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>

          <button
            type="button"
            onClick={onOpenFullscreen}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#30343B] transition-colors duration-150 hover:border-[#C5A45B] hover:bg-[#F8F7F3]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Fullscreen
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={isExporting}
            className="btn-navy-primary inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold disabled:opacity-60"
          >
            {isExporting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download PNG
          </button>
        </div>
      </div>

      {/* Expandable Banner Customization Fields */}
      {isCustomizeOpen && (
        <div className="rounded-b-2xl border-t border-[#30343B]/10 bg-[#F8F7F3] p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-[#24364B]">Banner Contact &amp; Copy Details</h3>
              <p className="mt-0.5 text-xs text-[#5C626E]">
                Updates both the live preview and the downloaded{' '}
                <span className="tabular-nums font-medium text-[#30343B]">
                  {FORMAT_SPECS[config.format].dimensionsLabel}
                </span>{' '}
                PNG file.
              </p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 text-xs font-semibold text-[#5C626E] transition-colors hover:text-[#24364B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#30343B]">Contact Number</span>
              <input
                type="tel"
                value={config.phoneNumber}
                onChange={(e) => onChange({ phoneNumber: e.target.value })}
                placeholder="+91 98765 43210"
                className="rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#30343B]">City / Service Area</span>
              <input
                type="text"
                value={config.city}
                onChange={(e) => onChange({ city: e.target.value })}
                placeholder="Enter your city"
                className="rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#30343B]">Owner Display Name</span>
              <input
                type="text"
                value={config.ownerName}
                onChange={(e) => onChange({ ownerName: e.target.value })}
                placeholder="SAGAR"
                className="rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#30343B]">Owner Title</span>
              <input
                type="text"
                value={config.ownerRole}
                onChange={(e) => onChange({ ownerRole: e.target.value })}
                placeholder="Founder & Director – KDN CRAFT"
                className="rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-semibold text-[#30343B]">Main Tagline</span>
              <input
                type="text"
                value={config.tagline}
                onChange={(e) => onChange({ tagline: e.target.value })}
                className="rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-sm text-[#30343B] focus:border-[#24364B] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-semibold text-[#30343B]">Bottom Closing Line</span>
              <input
                type="text"
                value={config.closingLine}
                onChange={(e) => onChange({ closingLine: e.target.value })}
                className="rounded-lg border border-[#30343B]/15 bg-white px-3 py-2 text-sm text-[#30343B] focus:border-[#24364B] focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-6 border-t border-[#30343B]/10 pt-4">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#30343B]">
              <input
                type="checkbox"
                checked={config.showPanelLabels}
                onChange={(e) => onChange({ showPanelLabels: e.target.checked })}
                className="h-4 w-4 accent-[#24364B]"
              />
              Show service captions on photo panels
            </label>

            <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#30343B]">
              <input
                type="checkbox"
                checked={config.showCornerFrame}
                onChange={(e) => onChange({ showCornerFrame: e.target.checked })}
                className="h-4 w-4 accent-[#24364B]"
              />
              Show muted gold corner accents
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

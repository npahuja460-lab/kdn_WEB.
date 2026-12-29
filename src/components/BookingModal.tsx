import { X } from 'lucide-react';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: 'construction' | 'pvc' | 'both';
  phoneNumber?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialService = 'both',
  phoneNumber,
  onClose,
}: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1B2939]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#30343B]/10 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] text-[#A68641] uppercase">
              KDN CRAFT · Owner &amp; Director: SAGAR
            </p>
            <h2
              id="booking-modal-title"
              className="font-display mt-1 text-xl font-bold tracking-[0.04em] text-[#24364B] sm:text-2xl"
            >
              Book Your Construction Project
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#30343B]/15 text-[#525863] transition-colors hover:border-[#24364B] hover:text-[#24364B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <BookingForm
          initialService={initialService}
          phoneNumber={phoneNumber}
          onSuccessDone={onClose}
          submitLabel="Submit Project Inquiry"
        />
      </div>
    </div>
  );
}

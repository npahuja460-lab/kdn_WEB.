import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface BookingFormProps {
  initialService?: 'construction' | 'pvc' | 'both';
  phoneNumber?: string;
  onSuccessDone?: () => void;
  submitLabel?: string;
}

export function BookingForm({
  initialService = 'both',
  phoneNumber,
  onSuccessDone,
  submitLabel = 'Book Your Construction Project',
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState<'construction' | 'pvc' | 'both'>(initialService);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setPhone('');
    setCity('');
    setNotes('');
    if (onSuccessDone) onSuccessDone();
  };

  if (submitted) {
    return (
      <div className="py-2">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C5A45B]" />
          <div>
            <h3 className="text-base font-bold text-[#24364B]">Project Inquiry Received</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4F5561]">
              Thank you, {name.trim()}. Your request for{' '}
              {service === 'construction'
                ? 'Complete Building Construction'
                : service === 'pvc'
                  ? 'PVC Interior & Home Finishing'
                  : 'Complete Building Construction and PVC Interior & Home Finishing'}{' '}
              has been recorded for {city.trim() || 'your site location'}. Our team will contact
              you at <span className="tabular-nums font-semibold text-[#24364B]">{phone.trim()}</span>.
            </p>
            {phoneNumber && phoneNumber.trim() && (
              <p className="mt-3 text-xs text-[#5C626E]">
                Direct line:{' '}
                <a
                  href={`tel:${phoneNumber.trim()}`}
                  className="tabular-nums font-semibold text-[#24364B] underline decoration-[#C5A45B] underline-offset-2"
                >
                  {phoneNumber.trim()}
                </a>
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="btn-navy-primary mt-6 w-full rounded-lg px-5 py-2.5 text-sm font-bold"
        >
          {onSuccessDone ? 'Done' : 'Submit Another Inquiry'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#30343B]">Full Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="rounded-lg border border-[#30343B]/15 bg-[#F8F7F3] px-3.5 py-2.5 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:bg-white focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#30343B]">Mobile Number</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="rounded-lg border border-[#30343B]/15 bg-[#F8F7F3] px-3.5 py-2.5 text-sm tabular-nums text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-[#30343B]">Project Location / City</span>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City, locality, or plot area"
          className="rounded-lg border border-[#30343B]/15 bg-[#F8F7F3] px-3.5 py-2.5 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:bg-white focus:outline-none"
        />
      </label>

      <div>
        <span className="mb-2 block text-xs font-semibold text-[#30343B]">Service Needed</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { id: 'construction' as const, label: 'Building Construction' },
            { id: 'pvc' as const, label: 'PVC Interior' },
            { id: 'both' as const, label: 'Both Services' },
          ].map((opt) => {
            const active = service === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setService(opt.id)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#24364B] bg-[#24364B] text-white'
                    : 'border-[#30343B]/15 bg-[#F8F7F3] text-[#30343B] hover:border-[#C5A45B]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-[#30343B]">Project Details</span>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Plot size, floors, or PVC ceiling and wall panel requirements"
          className="rounded-lg border border-[#30343B]/15 bg-[#F8F7F3] px-3.5 py-2.5 text-sm text-[#30343B] placeholder-[#8E939E] focus:border-[#24364B] focus:bg-white focus:outline-none"
        />
      </label>

      {error && <p className="text-xs font-semibold text-[#A13D2D]">{error}</p>}

      <button
        type="submit"
        className="btn-navy-primary w-full rounded-lg px-6 py-3 text-sm font-bold"
      >
        {submitLabel}
      </button>
    </form>
  );
}

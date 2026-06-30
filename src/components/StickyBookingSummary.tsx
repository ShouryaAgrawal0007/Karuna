import { useBooking } from '../context/BookingContext';
import { services } from '../data/services';
import TrustBanner from './TrustBanner';

function isToday(d: Date): boolean {
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
}

export default function StickyBookingSummary() {
  const { service, recipient, caregiverGenderPref, date, time, durationMinutes, price } = useBooking();

  const serviceName = service
    ? services.find((s) => s.id === service)?.name ?? null
    : null;

  const formattedDate = date
    ? isToday(date)
      ? 'Today'
      : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    : null;

  const durationLabel = durationMinutes
    ? durationMinutes >= 60
      ? `${durationMinutes / 60} ${durationMinutes / 60 === 1 ? 'Hour' : 'Hours'}`
      : `${durationMinutes} min`
    : null;

  const fields: { label: string; value: string | null; mono?: boolean }[] = [
    { label: 'Service', value: serviceName },
    { label: 'Recipient', value: recipient },
    { label: 'Caregiver Pref', value: caregiverGenderPref },
    { label: 'Date', value: formattedDate },
    { label: 'Time', value: time },
    { label: 'Duration', value: durationLabel },
    { label: 'Price', value: price ? `₹${price}` : null, mono: true },
  ];

  return (
    <div className="bg-white rounded-card shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-5">
      <h3 className="font-body font-semibold text-sm text-text-secondary uppercase tracking-wide mb-3">
        Booking Summary
      </h3>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-3">
        {fields.map(({ label, value, mono }) => (
          <div key={label}>
            <span className="text-xs text-text-muted font-body">{label}</span>
            {value ? (
              <p className={`text-sm font-medium text-text-primary ${mono ? 'font-mono' : 'font-body'}`}>
                {value}
              </p>
            ) : (
              <p className="text-sm italic text-text-muted font-body">Not selected yet</p>
            )}
          </div>
        ))}
      </div>
      <TrustBanner />
    </div>
  );
}

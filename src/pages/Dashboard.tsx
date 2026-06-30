import { useNavigate } from 'react-router-dom';
import { User, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { useBooking, type BookingHistoryEntry } from '../context/BookingContext';
import { services } from '../data/services';
import { pricingTiers } from '../data/pricing';
import BookingHeader from '../components/BookingHeader';
import PrimaryButton from '../components/PrimaryButton';

export default function Dashboard() {
  const navigate = useNavigate();
  const { getBookingHistory } = useBooking();

  const history = getBookingHistory();
  const sortedHistory = [...history].sort(
    (a, b) => new Date(b.confirmedAt).getTime() - new Date(a.confirmedAt).getTime()
  );

  const totalBookings = history.length;
  const totalSpent = history.reduce((sum, entry) => sum + (entry.price ?? 0), 0);
  const uniqueServices = new Set(history.map((e) => e.service)).size;

  function getServiceName(serviceId: string | null): string {
    if (!serviceId) return '—';
    return services.find((s) => s.id === serviceId)?.name ?? '—';
  }

  function getDurationLabel(minutes: number | null): string {
    if (!minutes) return '—';
    const tier = pricingTiers.find((t) => t.durationMinutes === minutes);
    if (tier) return tier.label;
    return minutes >= 60 ? `${minutes / 60} hr` : `${minutes} min`;
  }

  function formatDate(dateStr: string | null): string {
    if (!dateStr) return '—';
    try {
      return format(new Date(dateStr), 'MMM d, yyyy');
    } catch {
      return '—';
    }
  }

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand px-4 md:px-12 py-12">
        <div className="max-w-[1000px] mx-auto">
          {/* Profile section */}
          <div className="bg-white rounded-card p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-light-teal flex items-center justify-center shrink-0">
              <User className="h-9 w-9 text-primary-teal" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="font-display text-2xl text-primary-teal font-bold">
                Shourya Agrawal
              </h1>
              <p className="font-body text-sm text-text-secondary mt-1">
                Karuna Member
              </p>
            </div>
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-card p-6 text-center shadow-sm">
              <span className="font-mono text-3xl font-bold text-primary-teal block">
                {totalBookings}
              </span>
              <span className="font-body text-sm text-text-secondary uppercase tracking-wide">
                Total Bookings
              </span>
            </div>
            <div className="bg-white rounded-card p-6 text-center shadow-sm">
              <span className="font-mono text-3xl font-bold text-primary-teal block">
                ₹{totalSpent}
              </span>
              <span className="font-body text-sm text-text-secondary uppercase tracking-wide">
                Total Spent
              </span>
            </div>
            <div className="bg-white rounded-card p-6 text-center shadow-sm">
              <span className="font-mono text-3xl font-bold text-primary-teal block">
                {uniqueServices}
              </span>
              <span className="font-body text-sm text-text-secondary uppercase tracking-wide">
                Care Types
              </span>
            </div>
          </div>

          {/* Booking history */}
          <div className="mt-8">
            <h2 className="font-display text-2xl text-primary-teal font-bold mb-5">
              Your Bookings
            </h2>

            {sortedHistory.length === 0 ? (
              <div className="bg-white rounded-card p-12 text-center shadow-sm">
                <Calendar className="h-12 w-12 text-text-muted mx-auto" />
                <p className="font-body font-semibold text-lg text-text-primary mt-4">
                  No bookings yet
                </p>
                <p className="font-body text-sm text-text-secondary mt-2">
                  Your confirmed bookings will appear here.
                </p>
                <div className="mt-6 max-w-xs mx-auto">
                  <PrimaryButton onClick={() => navigate('/choose-service')}>
                    Book Your First Session
                  </PrimaryButton>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {sortedHistory.map((entry: BookingHistoryEntry) => (
                  <div
                    key={entry.bookingId}
                    className="bg-white rounded-card p-6 shadow-sm flex flex-col md:flex-row md:justify-between md:items-start gap-4"
                  >
                    <div>
                      <p className="font-body font-semibold text-lg text-text-primary">
                        {getServiceName(entry.service)}
                      </p>
                      <p className="font-body text-sm text-text-secondary mt-1">
                        {formatDate(entry.date)} · {entry.time ?? '—'} · {getDurationLabel(entry.durationMinutes)}
                      </p>
                      {entry.matchedCaregiver && (
                        <p className="font-body text-sm text-text-secondary mt-1 flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {entry.matchedCaregiver.name}
                        </p>
                      )}
                      <p className="font-mono text-xs text-text-muted mt-1">
                        {entry.bookingId}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-mono text-xl font-bold text-primary-teal">
                        ₹{entry.price}
                      </span>
                      <span className="inline-block bg-success/10 text-success font-body text-xs font-semibold uppercase tracking-wide rounded-full py-1 px-3">
                        Confirmed
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

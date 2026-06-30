import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, MapPin, Check } from 'lucide-react';
import { format, isToday } from 'date-fns';
import { useBooking } from '../context/BookingContext';
import { services } from '../data/services';
import { pricingTiers } from '../data/pricing';
import PrimaryButton from '../components/PrimaryButton';
import GhostButton from '../components/GhostButton';
import TrustBanner from '../components/TrustBanner';
import BookingHeader from '../components/BookingHeader';

export default function BookingConfirmed() {
  const navigate = useNavigate();
  const {
    service,
    date,
    time,
    durationMinutes,
    price,
    matchedCaregiver,
    bookingId,
    saveBookingToHistory,
  } = useBooking();

  const savedRef = useRef(false);

  // Guard: redirect if incomplete
  useEffect(() => {
    if (!matchedCaregiver || !bookingId) {
      navigate('/', { replace: true });
    }
  }, [matchedCaregiver, bookingId, navigate]);

  // Save to history once on mount
  useEffect(() => {
    if (matchedCaregiver && bookingId && !savedRef.current) {
      savedRef.current = true;
      saveBookingToHistory();
    }
  }, [matchedCaregiver, bookingId, saveBookingToHistory]);

  if (!matchedCaregiver || !bookingId) return null;

  // Derive display values from context
  const serviceName = service
    ? services.find((s) => s.id === service)?.name ?? '—'
    : '—';

  const formattedDate = date
    ? isToday(date)
      ? 'Today'
      : format(date, 'MMM d, yyyy')
    : '—';

  const durationLabel = durationMinutes
    ? pricingTiers.find((t) => t.durationMinutes === durationMinutes)?.label
      ?? (durationMinutes >= 60
        ? `${durationMinutes / 60} ${durationMinutes / 60 === 1 ? 'Hour' : 'Hours'}`
        : `${durationMinutes} Minutes`)
    : '—';

  const summaryFields = [
    { label: 'Service', value: serviceName },
    { label: 'Date', value: formattedDate },
    { label: 'Time', value: time ?? '—' },
    { label: 'Duration', value: durationLabel },
    { label: 'Caregiver', value: matchedCaregiver.name },
    { label: 'Booking ID', value: bookingId, mono: true, teal: true },
  ];

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand px-4 md:px-12 py-12">
        <div className="max-w-[900px] mx-auto">
        {/* Success header */}
        <div className="flex flex-col items-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-success" />
          </motion.div>
          <h1 className="font-display text-3xl md:text-4xl text-primary-teal font-bold text-center mt-4">
            Your caregiver is on the way.
          </h1>
        </div>

        {/* Confirmation summary card */}
        <div className="bg-white border-2 border-success rounded-card p-6 md:p-10 shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {summaryFields.map(({ label, value, mono, teal }) => (
              <div key={label}>
                <span className="font-body text-xs uppercase tracking-wide text-text-secondary block mb-1">
                  {label}
                </span>
                <span
                  className={`
                    text-base font-semibold block
                    ${mono ? 'font-mono' : 'font-body'}
                    ${teal ? 'text-primary-teal' : 'text-text-primary'}
                  `}
                >
                  {value}
                </span>
              </div>
            ))}
            {/* Total Amount — special styling */}
            <div>
              <span className="font-body text-xs uppercase tracking-wide text-text-secondary block mb-1">
                Total Amount
              </span>
              <span className="font-mono text-xl font-bold text-primary-teal block">
                ₹{price}
              </span>
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="bg-light-teal rounded-card h-[280px] w-full flex flex-col items-center justify-center relative overflow-hidden mb-6">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm mb-3">
            <MapPin className="w-10 h-10 text-primary-teal" />
          </div>
          <p className="font-body text-sm text-text-secondary">Route map coming soon</p>
        </div>

        {/* Timeline card */}
        <div className="bg-white rounded-card p-6 md:p-8 shadow-sm mb-6">
          <h2 className="font-body font-semibold text-base uppercase tracking-wide text-primary-teal mb-6">
            Booking Status
          </h2>

          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-[11px] top-1 bottom-1 w-0.5 bg-light-teal" />
            {/* Completed segments overlay */}
            <div className="absolute left-[11px] top-1 h-[calc(100%-48px)] w-0.5 bg-success" />

            {/* Item 1 — Completed */}
            <div className="relative pb-8">
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full bg-success flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-white" />
              </div>
              <p className="font-body font-semibold text-text-primary">Booking Confirmed</p>
            </div>

            {/* Item 2 — Completed */}
            <div className="relative pb-8">
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full bg-success flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-white" />
              </div>
              <p className="font-body font-semibold text-text-primary">Caregiver Assigned</p>
              <p className="font-body text-sm text-text-secondary mt-0.5">
                {matchedCaregiver.name} has been assigned
              </p>
            </div>

            {/* Item 3 — Active */}
            <div className="relative">
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full border-2 border-primary-teal bg-white flex items-center justify-center">
                <motion.div
                  className="w-2.5 h-2.5 rounded-full bg-primary-teal"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <p className="font-body font-semibold text-primary-teal">Caregiver On The Way</p>
              <p className="font-body text-sm text-text-secondary mt-0.5">On the way</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          {/* Track Caregiver — disabled */}
          <button
            type="button"
            disabled
            className="flex-1 py-4 px-6 rounded-card font-body font-semibold text-base
              bg-light-teal text-primary-teal opacity-60 cursor-not-allowed
              flex flex-col items-center gap-1"
          >
            <span>Track Caregiver</span>
            <span className="font-mono text-xs uppercase bg-white/50 px-2 py-0.5 rounded-full">
              Coming soon
            </span>
          </button>

          {/* View Booking Details */}
          <div className="flex-1">
            <PrimaryButton onClick={() => console.log('View booking details — screen not yet built')}>
              View Booking Details
            </PrimaryButton>
          </div>

          {/* View My Bookings */}
          <div className="flex-1">
            <GhostButton onClick={() => navigate('/dashboard')}>
              View My Bookings
            </GhostButton>
          </div>

          {/* Back to Home */}
          <div className="flex-1">
            <GhostButton onClick={() => navigate('/')}>
              Back to Home
            </GhostButton>
          </div>
        </div>

        {/* Trust footer */}
        <TrustBanner />
      </div>
    </div>
    </>
  );
}

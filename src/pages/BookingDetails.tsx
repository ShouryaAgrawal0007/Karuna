import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { pricingTiers } from '../data/pricing';
import ProgressBar from '../components/ProgressBar';
import PrimaryButton from '../components/PrimaryButton';
import GhostButton from '../components/GhostButton';
import StickyBookingSummary from '../components/StickyBookingSummary';
import BookingHeader from '../components/BookingHeader';
import RevealOnScroll from '../components/RevealOnScroll';

/* ─── Generate time slots from 6:00 AM to 10:00 PM in 30-min steps ─── */
function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 6; hour <= 22; hour++) {
    for (let min = 0; min < 60; min += 30) {
      if (hour === 22 && min > 0) break; // stop after 10:00 PM
      const h = hour % 12 === 0 ? 12 : hour % 12;
      const ampm = hour < 12 ? 'AM' : 'PM';
      const minutes = min === 0 ? '00' : '30';
      slots.push(`${h}:${minutes} ${ampm}`);
    }
  }
  return slots;
}

const timeSlots = generateTimeSlots();

export default function BookingDetails() {
  const navigate = useNavigate();
  const {
    date: contextDate,
    time: contextTime,
    durationMinutes: contextDuration,
    setDate,
    setTime,
    setDurationMinutes,
    setPrice,
  } = useBooking();

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 7);

  const [selectedDate, setSelectedDate] = useState<Date>(contextDate ?? today);
  const [selectedTime, setSelectedTime] = useState<string | null>(contextTime);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(contextDuration);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync initial date to context on mount if not already set
  useEffect(() => {
    if (!contextDate) {
      setDate(today);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isValid = selectedDate !== null && selectedTime !== null && selectedDuration !== null;

  function handleDateSelect(day: Date | undefined) {
    if (day) {
      setSelectedDate(day);
      setDate(day);
    }
  }

  function handleTimeSelect(time: string) {
    setSelectedTime(time);
    setTime(time);
    setDropdownOpen(false);
  }

  function handleDurationSelect(durationMinutes: number, price: number) {
    setSelectedDuration(durationMinutes);
    setDurationMinutes(durationMinutes);
    setPrice(price);
  }

  function handleContinue() {
    if (isValid) {
      navigate('/scope-declaration');
    }
  }

  function handleBack() {
    navigate('/care-details');
  }

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand px-4 md:px-12 py-12 pb-28 lg:pb-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Progress */}
          <ProgressBar currentStep={3} totalSteps={6} />

        {/* Heading */}
        <RevealOnScroll>
          <h1 className="font-display text-3xl md:text-4xl text-primary-teal font-bold mt-8">
            When do you need care?
          </h1>
          <p className="font-body text-base text-text-secondary mt-2">
            Choose your preferred date, time, and duration.
          </p>
        </RevealOnScroll>

        {/* Two-column layout */}
        <div className="mt-10 flex flex-col lg:flex-row gap-8">
          {/* Left column */}
          <div className="w-full lg:w-[70%]">
            {/* Section 1: Select date */}
            <div>
              <h2 className="font-body font-semibold text-base text-text-primary mb-4">
                Select date
              </h2>
              <div className="bg-white rounded-card p-6 inline-block rdp-karuna">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  disabled={{ before: today, after: maxDate }}
                  defaultMonth={today}
                />
              </div>
            </div>

            {/* 48px spacer */}
            <div className="h-12" />

            {/* Section 2: Select time */}
            <div>
              <h2 className="font-body font-semibold text-base text-text-primary mb-4">
                Select time
              </h2>
              <div ref={dropdownRef} className="relative w-full max-w-xs">
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full flex items-center justify-between bg-white border border-light-teal rounded-chip px-4 h-12 cursor-pointer hover:border-primary-teal transition-colors"
                >
                  {selectedTime ? (
                    <span className="font-mono font-medium text-primary-teal">{selectedTime}</span>
                  ) : (
                    <span className="font-body text-text-muted">Choose time</span>
                  )}
                  <ChevronDown className={`h-5 w-5 text-text-muted transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-chip shadow-lg border border-light-teal max-h-60 overflow-y-auto z-40">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleTimeSelect(slot)}
                        className={`
                          w-full text-left px-4 py-3 font-mono text-sm cursor-pointer transition-colors
                          ${selectedTime === slot ? 'bg-light-teal text-primary-teal font-medium' : 'hover:bg-light-teal text-text-primary'}
                        `}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 48px spacer */}
            <div className="h-12" />

            {/* Section 3: Select duration */}
            <div>
              <h2 className="font-body font-semibold text-base text-text-primary mb-4">
                Select duration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pricingTiers.map((tier) => {
                  const isActive = selectedDuration === tier.durationMinutes;
                  return (
                    <button
                      key={tier.durationMinutes}
                      type="button"
                      onClick={() => handleDurationSelect(tier.durationMinutes, tier.price)}
                      className={`
                        relative rounded-chip p-5 text-left cursor-pointer transition-all duration-200 border-2
                        ${isActive
                          ? 'bg-primary-teal border-primary-teal text-white shadow-md'
                          : 'bg-light-teal border-light-teal hover:shadow-md hover:border-secondary-teal'
                        }
                      `}
                    >
                      {isActive && (
                        <CheckCircle className="absolute top-3 right-3 h-5 w-5 text-white" />
                      )}
                      <span className={`font-body font-semibold text-base block ${isActive ? 'text-white' : 'text-text-primary'}`}>
                        {tier.label}
                      </span>
                      <span className={`font-mono text-lg font-bold block mt-1 ${isActive ? 'text-white' : 'text-primary-teal'}`}>
                        ₹{tier.price}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="font-body text-sm text-text-secondary italic mt-4">
                Caregiver availability will be confirmed after booking.
              </p>
            </div>
          </div>

          {/* Right column — Summary + CTA (desktop only) */}
          <div className="hidden lg:block lg:w-[30%]">
            <div className="sticky top-8">
              <StickyBookingSummary />
              <div className="mt-4 flex flex-col gap-3">
                <PrimaryButton onClick={handleContinue} disabled={!isValid}>
                  Continue
                </PrimaryButton>
                <GhostButton onClick={handleBack}>
                  Back
                </GhostButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky buttons */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.08)] p-4 z-50">
        <div className="flex gap-3">
          <div className="w-1/3">
            <GhostButton onClick={handleBack}>Back</GhostButton>
          </div>
          <div className="flex-1">
            <PrimaryButton onClick={handleContinue} disabled={!isValid}>
              Continue
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

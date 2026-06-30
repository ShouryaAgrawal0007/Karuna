import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useBooking, type BookingState } from '../context/BookingContext';
import ProgressBar from '../components/ProgressBar';
import PrimaryButton from '../components/PrimaryButton';
import GhostButton from '../components/GhostButton';
import StickyBookingSummary from '../components/StickyBookingSummary';
import BookingHeader from '../components/BookingHeader';
import RevealOnScroll from '../components/RevealOnScroll';

const recipientOptions: BookingState['recipient'][] = [
  'Senior',
  'Mother',
  'Baby',
  'Recovering Patient',
];

const genderOptions: BookingState['caregiverGenderPref'][] = [
  'Female',
  'Male',
  'No Preference',
];

export default function CareDetails() {
  const navigate = useNavigate();
  const {
    recipient: contextRecipient,
    caregiverGenderPref: contextGenderPref,
    setRecipient: setContextRecipient,
    setCaregiverGenderPref: setContextGenderPref,
  } = useBooking();

  const [recipient, setRecipient] = useState<BookingState['recipient']>(contextRecipient);
  const [genderPref, setGenderPref] = useState<BookingState['caregiverGenderPref']>(contextGenderPref);

  const isValid = recipient !== null && genderPref !== null;

  function handleRecipientSelect(value: BookingState['recipient']) {
    setRecipient(value);
    setContextRecipient(value);
  }

  function handleGenderSelect(value: BookingState['caregiverGenderPref']) {
    setGenderPref(value);
    setContextGenderPref(value);
  }

  function handleContinue() {
    if (isValid) {
      navigate('/booking-details');
    }
  }

  function handleBack() {
    navigate('/choose-service');
  }

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand px-4 md:px-12 py-12 pb-28 lg:pb-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Progress */}
          <ProgressBar currentStep={2} totalSteps={6} />

        {/* Heading */}
        <RevealOnScroll>
          <h1 className="font-display text-3xl md:text-4xl text-primary-teal font-bold mt-8">
            Tell us more
          </h1>
          <p className="font-body text-base text-text-secondary mt-2">
            This helps us match the right caregiver.
          </p>
        </RevealOnScroll>

        {/* Two-column layout */}
        <div className="mt-10 flex flex-col lg:flex-row gap-8">
          {/* Left column */}
          <div className="w-full lg:w-[70%]">
            {/* Section 1: Who is receiving care? */}
            <div>
              <h2 className="font-body font-semibold text-base text-text-primary mb-4">
                Who is receiving care?
              </h2>
              <div className="flex flex-wrap gap-3">
                {recipientOptions.map((option) => (
                  <Chip
                    key={option}
                    label={option!}
                    selected={recipient === option}
                    onClick={() => handleRecipientSelect(option)}
                  />
                ))}
              </div>
            </div>

            {/* 48px spacer */}
            <div className="h-12" />

            {/* Section 2: Preferred caregiver gender */}
            <div>
              <h2 className="font-body font-semibold text-base text-text-primary mb-1">
                Preferred caregiver gender
              </h2>
              <p className="font-body text-sm text-text-secondary mb-4">
                We'll use this to match the most suitable caregiver.
              </p>
              <div className="flex flex-wrap gap-3">
                {genderOptions.map((option) => (
                  <Chip
                    key={option}
                    label={option!}
                    selected={genderPref === option}
                    onClick={() => handleGenderSelect(option)}
                  />
                ))}
              </div>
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

/* ─── Chip sub-component ─── */

interface ChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

function Chip({ label, selected, onClick }: ChipProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      animate={{
        backgroundColor: selected ? '#075C51' : '#E6F4F2',
        color: selected ? '#FFFFFF' : '#1A2332',
      }}
      transition={{ duration: 0.2 }}
      className={`
        inline-flex items-center gap-2 py-3 px-6 rounded-chip
        font-body text-sm cursor-pointer border-0 outline-none
        ${selected ? 'font-semibold' : 'font-medium hover:bg-light-teal/80'}
      `}
    >
      {selected && <CheckCircle className="h-4 w-4" />}
      {label}
    </motion.button>
  );
}

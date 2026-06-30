import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, CheckCircle, Star, Navigation } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { caregivers } from '../data/caregivers';
import PrimaryButton from '../components/PrimaryButton';
import BookingHeader from '../components/BookingHeader';

function getSpecialistLabel(service: string | null): string {
  switch (service) {
    case 'senior':
      return 'Senior Care Specialist';
    case 'mom-baby':
      return 'Mom & Baby Care Specialist';
    case 'recovery':
      return 'Recovery Care Specialist';
    default:
      return 'Care Specialist';
  }
}

export default function FindingCaregiver() {
  const navigate = useNavigate();
  const { otpVerified, service, matchedCaregiver, setMatchedCaregiver, setBookingId } = useBooking();
  const [matched, setMatched] = useState(false);

  // Guard: redirect if not verified
  useEffect(() => {
    if (!otpVerified) {
      navigate('/scope-declaration', { replace: true });
    }
  }, [otpVerified, navigate]);

  // Matching timer
  useEffect(() => {
    if (!otpVerified) return;

    const timeout = setTimeout(() => {
      // Filter caregivers matching the selected service
      const pool = caregivers.filter((c) => c.specialistType === service);
      const picked = pool[Math.floor(Math.random() * pool.length)];

      setMatchedCaregiver({
        name: picked.name,
        specialistLabel: getSpecialistLabel(service),
        rating: picked.rating,
        distanceKm: picked.distanceKm,
        languages: picked.languages,
        experienceYears: picked.experienceYears,
      });

      const randomDigits = String(Math.floor(1000 + Math.random() * 9000));
      setBookingId(`KR-2026-${randomDigits}`);

      setMatched(true);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [otpVerified, service, setMatchedCaregiver, setBookingId]);

  function handleConfirm() {
    navigate('/confirmed');
  }

  // Don't render anything if redirecting
  if (!otpVerified) return null;

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[500px] mx-auto">
        <AnimatePresence mode="wait">
          {!matched ? (
            <motion.div
              key="searching"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              {/* Pulse animation */}
              <div className="relative flex items-center justify-center w-[200px] h-[200px] mb-6">
                {/* Ripple rings */}
                {[0, 0.6, 1.2].map((delay, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-24 h-24 rounded-full border-2 border-primary-teal"
                    animate={{
                      scale: [1, 2.5],
                      opacity: [0.4, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay,
                      ease: 'easeOut',
                    }}
                  />
                ))}
                {/* Center circle */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-primary-teal flex items-center justify-center">
                  <Search className="w-10 h-10 text-white" />
                </div>
              </div>

              {/* Text */}
              <h1 className="font-display text-3xl text-primary-teal font-bold text-center">
                Finding your caregiver...
              </h1>
              <p className="font-body text-base text-text-secondary text-center mt-2">
                Matching you with the nearest verified professional.
              </p>

              {/* Loading dots */}
              <div className="flex items-center gap-2 mt-6">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full bg-primary-teal"
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="matched"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-white rounded-card p-6 md:p-12 shadow-sm"
            >
              {/* Avatar with verified badge */}
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-[120px] h-[120px] rounded-full bg-light-teal flex items-center justify-center">
                    <User className="w-14 h-14 text-primary-teal" />
                  </div>
                  {/* Verified badge */}
                  <div className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-success flex items-center justify-center border-2 border-white">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Caregiver info — pulled from context */}
              <h2 className="font-display text-2xl text-primary-teal font-bold text-center">
                {matchedCaregiver?.name}
              </h2>
              <p className="font-body text-sm text-text-secondary font-medium text-center mt-1">
                {matchedCaregiver?.specialistLabel}
              </p>

              {/* Stats row */}
              <div className="flex items-center justify-center gap-4 mt-4">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-amber fill-amber" />
                  <span className="font-mono text-sm font-semibold text-text-primary">
                    {matchedCaregiver?.rating}
                  </span>
                </span>
                <span className="text-text-muted">·</span>
                <span className="font-body text-sm text-text-secondary">
                  {matchedCaregiver?.experienceYears} years experience
                </span>
              </div>

              {/* Languages */}
              <p className="font-body text-sm text-text-muted text-center mt-2">
                {matchedCaregiver?.languages.join(' · ')}
              </p>

              {/* Distance */}
              <p className="font-body text-sm font-medium text-amber text-center mt-4">
                {matchedCaregiver?.distanceKm} km away
              </p>

              {/* Status */}
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <Navigation className="h-4 w-4 text-success" />
                <span className="font-body text-sm font-semibold text-success">
                  On the way
                </span>
              </div>

              {/* Confirm button */}
              <div className="mt-8">
                <PrimaryButton onClick={handleConfirm}>
                  Confirm Booking
                </PrimaryButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    </>
  );
}

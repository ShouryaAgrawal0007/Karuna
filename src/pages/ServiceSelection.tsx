import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Baby, Bandage, ChevronDown, CheckCircle, X, TriangleAlert } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { services, cannotDo } from '../data/services';
import ProgressBar from '../components/ProgressBar';
import PrimaryButton from '../components/PrimaryButton';
import StickyBookingSummary from '../components/StickyBookingSummary';
import BookingHeader from '../components/BookingHeader';
import RevealOnScroll from '../components/RevealOnScroll';

const serviceIcons: Record<string, typeof Heart> = {
  senior: Heart,
  'mom-baby': Baby,
  recovery: Bandage,
};

export default function ServiceSelection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { setService } = useBooking();
  const navigate = useNavigate();

  function handleCardClick(id: 'senior' | 'mom-baby' | 'recovery') {
    if (selectedId === id) {
      setSelectedId(null);
      setService(null);
    } else {
      setSelectedId(id);
      setService(id);
    }
  }

  function handleContinue() {
    if (selectedId) {
      navigate('/care-details');
    }
  }

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand px-4 md:px-12 py-12 pb-28 lg:pb-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Progress */}
          <ProgressBar currentStep={1} totalSteps={6} />

        {/* Heading */}
        <RevealOnScroll>
          <h1 className="font-display text-3xl md:text-4xl text-primary-teal font-bold mt-8">
            What kind of care do you need?
          </h1>
          <p className="font-body text-base text-text-secondary mt-2">
            Select the type of care your loved one needs.
          </p>
        </RevealOnScroll>

        {/* Two-column layout */}
        <div className="mt-10 flex flex-col lg:flex-row gap-8">
          {/* Left column — Service cards */}
          <div className="flex flex-col gap-4 w-full lg:w-[70%]">
            {services.map((service) => {
              const Icon = serviceIcons[service.id];
              const isSelected = selectedId === service.id;

              return (
                <div
                  key={service.id}
                  className={`
                    rounded-card transition-all duration-200
                    ${isSelected
                      ? 'border-2 border-primary-teal bg-light-teal/30 shadow-lg'
                      : 'border-2 border-light-teal bg-white shadow-sm hover:shadow-md'
                    }
                  `}
                >
                  {/* Header row — always visible, clickable */}
                  <button
                    type="button"
                    onClick={() => handleCardClick(service.id)}
                    className="w-full flex items-center gap-3 md:gap-4 p-5 md:p-8 cursor-pointer text-left"
                  >
                    <div className="shrink-0">
                      <Icon className="h-8 w-8 md:h-10 md:w-10 text-primary-teal" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-body font-semibold text-lg md:text-xl text-primary-teal block">
                        {service.name}
                      </span>
                      <span className="font-body text-sm text-text-secondary block mt-0.5">
                        {service.hook}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isSelected ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0"
                    >
                      <ChevronDown className="h-5 w-5 md:h-6 md:w-6 text-text-muted" />
                    </motion.div>
                  </button>

                  {/* Expanded content */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-8 pb-5 md:pb-8 pt-0">
                          {/* What we provide */}
                          <h3 className="font-body font-semibold text-base text-text-primary mb-3">
                            What we provide
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {service.canDo.map((item) => (
                              <div key={item} className="flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />
                                <span className="font-body text-sm text-text-primary">{item}</span>
                              </div>
                            ))}
                          </div>

                          {/* Spacer */}
                          <div className="h-6" />

                          {/* Warning card — always visible when expanded */}
                          <div className="bg-amber-bg border border-amber rounded-card p-4 md:p-6">
                            <div className="flex items-center gap-2 mb-3">
                              <TriangleAlert className="h-5 w-5 text-amber shrink-0" />
                              <h4 className="font-body font-semibold text-base text-amber">
                                What caregivers will NOT do
                              </h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {cannotDo.map((item) => (
                                <div key={item} className="flex items-start gap-2">
                                  <X className="h-4 w-4 text-error shrink-0 mt-0.5" />
                                  <span className="font-body text-sm text-text-primary">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right column — Summary + CTA (desktop only) */}
          <div className="hidden lg:block lg:w-[30%]">
            <div className="sticky top-8">
              <StickyBookingSummary />
              <div className="mt-4">
                <PrimaryButton onClick={handleContinue} disabled={!selectedId}>
                  Continue
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.08)] p-4 z-50">
        <PrimaryButton onClick={handleContinue} disabled={!selectedId}>
          Continue
        </PrimaryButton>
      </div>
    </div>
    </>
  );
}

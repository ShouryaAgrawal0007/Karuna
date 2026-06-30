import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, TriangleAlert, X, CheckCircle } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { cannotDo } from '../data/services';
import ProgressBar from '../components/ProgressBar';
import PrimaryButton from '../components/PrimaryButton';
import GhostButton from '../components/GhostButton';
import BookingHeader from '../components/BookingHeader';
import RevealOnScroll from '../components/RevealOnScroll';

export default function ScopeDeclaration() {
  const navigate = useNavigate();
  const { otpVerified, setOtpVerified } = useBooking();

  // Generate a stable 4-digit code on mount
  const [code] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));

  // OTP input state
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [shaking, setShaking] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  function handleDigitChange(index: number, value: string) {
    // Only allow numeric input
    if (value && !/^\d$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value;
    setDigits(newDigits);
    setStatus('idle');

    // Auto-advance to next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if all 4 digits entered
    if (value && index === 3) {
      const entered = newDigits.join('');
      if (entered === code) {
        setStatus('success');
        setOtpVerified(true);
      } else {
        setStatus('error');
        setOtpVerified(false);
        setShaking(true);
        // Clear and refocus after shake animation
        setTimeout(() => {
          setShaking(false);
          setDigits(['', '', '', '']);
          setStatus('idle');
          inputRefs.current[0]?.focus();
        }, 500);
      }
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handleContinue() {
    if (otpVerified) {
      navigate('/finding-caregiver');
    }
  }

  function handleBack() {
    navigate('/booking-details');
  }

  function getInputBorderClass() {
    if (status === 'success') return 'border-success bg-success/10';
    if (status === 'error') return 'border-error';
    return 'border-light-teal';
  }

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-warm-sand px-4 md:px-12 py-12 pb-28 lg:pb-12">
        <div className="max-w-[800px] mx-auto">
          {/* Progress */}
          <ProgressBar currentStep={4} totalSteps={6} />

        {/* Shield illustration */}
        <RevealOnScroll>
          <div className="flex justify-center mt-10">
            <div className="w-[120px] h-[120px] bg-light-teal rounded-full flex items-center justify-center">
              <ShieldCheck className="w-16 h-16 text-primary-teal" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="font-display text-3xl md:text-4xl text-primary-teal font-bold text-center mt-6 mb-8">
            Before we continue
          </h1>
        </RevealOnScroll>

        {/* Declaration card */}
        <div className="bg-white rounded-card p-6 md:p-10 shadow-sm mb-6">
          <p className="font-body text-base text-text-primary leading-relaxed">
            I understand that the Karuna caregiver assigned to this session provides personal and daily living assistance only. They are not trained medical professionals and will not perform any clinical procedures, administer medication, or make medical decisions.
          </p>

          {/* Warning sub-card */}
          <div className="mt-8 bg-amber-bg border-2 border-amber border-l-4 rounded-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <TriangleAlert className="h-5 w-5 text-amber shrink-0" />
              <h3 className="font-body font-semibold text-base text-amber">
                What caregivers cannot do
              </h3>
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

        {/* Verification card */}
        <div className="bg-white rounded-card p-6 md:p-10 shadow-sm">
          <div className="flex flex-col items-center">
            <h2 className="font-body font-semibold text-xl text-text-primary mb-2">
              Verify &amp; Confirm
            </h2>
            <p className="font-body text-sm text-text-secondary text-center mb-6">
              A 4-digit code is shown below. Enter it to confirm you understand the scope.
            </p>

            {/* Code display */}
            <div className="bg-light-teal rounded-chip py-4 px-6 mb-6">
              <span className="font-mono text-2xl font-bold text-primary-teal tracking-widest">
                {code}
              </span>
            </div>

            <p className="font-body text-sm text-text-secondary mb-4">
              Enter this code below:
            </p>

            {/* OTP input boxes */}
            <motion.div
              className="flex gap-3 mb-6"
              animate={shaking ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {digits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  disabled={status === 'success'}
                  className={`
                    w-[60px] h-[60px] border-2 rounded-chip bg-white text-center
                    font-mono text-2xl font-bold text-primary-teal
                    outline-none transition-colors duration-200
                    focus:border-primary-teal
                    ${getInputBorderClass()}
                    ${status === 'success' ? 'cursor-default' : ''}
                  `}
                />
              ))}
            </motion.div>

            {/* Success indicator */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex items-center gap-2 mb-6"
              >
                <CheckCircle className="h-5 w-5 text-success" />
                <span className="font-body text-sm font-medium text-success">
                  Verified successfully
                </span>
              </motion.div>
            )}

            {/* Continue button */}
            <div className="w-full mt-2">
              <PrimaryButton onClick={handleContinue} disabled={!otpVerified}>
                Confirm &amp; Continue
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* Back button */}
        <div className="mt-4 max-w-xs mx-auto">
          <GhostButton onClick={handleBack}>
            Back
          </GhostButton>
        </div>
      </div>
    </div>
    </>
  );
}

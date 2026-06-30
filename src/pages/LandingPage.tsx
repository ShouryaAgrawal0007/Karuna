import { useNavigate } from 'react-router-dom';
import { Heart, Baby, Bandage, Clock, UserCircle, ClipboardList, Users, CalendarClock, ShieldCheck, Search, Star, CheckCircle, User, Zap, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '../data/services';
import { pricingTiers } from '../data/pricing';
import { caregivers } from '../data/caregivers';
import { useBooking } from '../context/BookingContext';
import PrimaryButton from '../components/PrimaryButton';
import GhostButton from '../components/GhostButton';
import RevealOnScroll from '../components/RevealOnScroll';

const serviceIcons: Record<string, typeof Heart> = {
  senior: Heart,
  'mom-baby': Baby,
  recovery: Bandage,
};

// Stagger animation variants for hero entrance
const heroContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const howItWorksSteps = [
  { icon: ClipboardList, title: 'Choose your care', desc: 'Pick from Senior Care, Mom & Baby Care, or Recovery Care.' },
  { icon: Users, title: 'Share the details', desc: 'Tell us who needs care and any caregiver preferences.' },
  { icon: CalendarClock, title: 'Pick your time', desc: 'Choose a date, time, and session length. Price updates live.' },
  { icon: ShieldCheck, title: 'Confirm the scope', desc: 'Review what your caregiver will and won\'t do, then verify.' },
  { icon: Search, title: 'Get matched', desc: 'We instantly match you with a nearby verified caregiver.' },
  { icon: Heart, title: 'Care arrives', desc: 'Your caregiver is confirmed and on the way.' },
];

function getCaregiverSpecialistLabel(type: string): string {
  switch (type) {
    case 'senior': return 'Senior Care Specialist';
    case 'mom-baby': return 'Mom & Baby Care Specialist';
    case 'recovery': return 'Recovery Care Specialist';
    default: return 'Care Specialist';
  }
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { service: contextService, otpVerified, durationMinutes, recipient, bookingId: contextBookingId, clearActiveBooking } = useBooking();

  const showcaseCaregiver = caregivers[0];
  const showcaseLabel = getCaregiverSpecialistLabel(showcaseCaregiver.specialistType);

  const hasInProgressBooking = contextService !== null && contextBookingId === null;
  const inProgressServiceName = hasInProgressBooking
    ? services.find((s) => s.id === contextService)?.name ?? 'Care'
    : null;

  function getResumeStepPath(): string {
    if (otpVerified) return '/finding-caregiver';
    if (durationMinutes !== null) return '/scope-declaration';
    if (recipient !== null) return '/booking-details';
    if (contextService !== null) return '/care-details';
    return '/choose-service';
  }

  function handleStartBooking() {
    if (hasInProgressBooking) {
      const confirmed = window.confirm(
        'You have a booking in progress. Click OK to resume it, or Cancel to discard it and start a new booking.'
      );
      if (confirmed) {
        navigate(getResumeStepPath());
      } else {
        clearActiveBooking();
        navigate('/choose-service');
      }
    } else {
      navigate('/choose-service');
    }
  }

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleResume() {
    navigate(getResumeStepPath());
  }

  function handleDiscard() {
    clearActiveBooking();
  }

  const navTabs: { label: string; action: () => void }[] = [
    { label: 'Find Care', action: () => {} },
    { label: 'How it Works', action: () => scrollToSection('how-it-works') },
    { label: 'Our Caregivers', action: () => scrollToSection('our-caregivers') },
    { label: 'Resources', action: () => {} },
  ];

  return (
    <div className="min-h-screen bg-warm-sand">
      {/* ─── Sticky Nav ─── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 md:px-12 py-3 flex items-center justify-between">
          <span className="font-display text-2xl font-bold text-primary-teal">Karuna</span>

          {/* Center nav tabs — desktop only */}
          <div className="hidden md:flex items-center gap-8">
            {navTabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={tab.action}
                className="font-body text-sm font-medium text-text-secondary hover:text-primary-teal transition-colors duration-200 cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="cursor-pointer"
              aria-label="My Bookings"
            >
              <UserCircle className="h-6 w-6 text-primary-teal hover:text-secondary-teal transition-colors" />
            </button>
            <button
              type="button"
              onClick={handleStartBooking}
              className="py-2.5 px-6 rounded-card font-body font-semibold text-sm text-white bg-primary-teal hover:bg-secondary-teal transition-colors cursor-pointer"
            >
              Book Now
            </button>
          </div>
        </div>
      </nav>

      {/* ─── Resume Banner ─── */}
      {hasInProgressBooking && (
        <div className="px-4 md:px-12 pt-6">
          <div className="max-w-[1200px] mx-auto bg-light-teal rounded-card p-5 md:px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary-teal shrink-0" />
              <div>
                <p className="font-body font-semibold text-text-primary">
                  You have a booking in progress
                </p>
                <p className="font-body text-sm text-text-secondary">
                  {inProgressServiceName} · Step in progress
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-40">
                <PrimaryButton onClick={handleResume}>Resume Booking</PrimaryButton>
              </div>
              <div className="w-24">
                <GhostButton onClick={handleDiscard}>Discard</GhostButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Hero Section ─── */}
      <section className="bg-warm-sand px-6 md:px-12 py-20 lg:py-28 overflow-hidden relative">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left column — text with stagger entrance */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={heroItemVariants} className="font-mono text-xs tracking-[0.15em] text-secondary-teal uppercase">
              VERIFIED CAREGIVERS · ON YOUR TERMS
            </motion.p>
            <motion.h1 variants={heroItemVariants} className="font-display text-5xl lg:text-6xl text-primary-teal font-bold leading-[1.05] mt-5">
              Let's care better, together.
            </motion.h1>
            <motion.p variants={heroItemVariants} className="font-body text-lg text-text-secondary max-w-md leading-relaxed mt-5">
              Book a verified, trained caregiver for the people who matter most — seniors, new mothers, or anyone recovering.
            </motion.p>

            {/* CTA row */}
            <motion.div variants={heroItemVariants} className="flex flex-wrap gap-4 mt-8">
              <div>
                <PrimaryButton onClick={handleStartBooking}>Start Booking</PrimaryButton>
              </div>
              <div>
                <GhostButton onClick={() => scrollToSection('how-it-works')}>How it works</GhostButton>
              </div>
            </motion.div>

            {/* Trust stats */}
            <motion.div variants={heroItemVariants} className="flex gap-8 mt-10">
              {[
                { number: '100%', label: 'Verified caregivers' },
                { number: '3', label: 'Care categories' },
                { number: '₹199', label: 'Starting price' },
              ].map(({ number, label }) => (
                <div key={label}>
                  <span className="font-mono text-2xl font-bold text-primary-teal block">{number}</span>
                  <span className="font-body text-xs text-text-secondary uppercase tracking-wide">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column — caregiver showcase card + floating badges */}
          <div className="flex justify-center lg:justify-end relative">
            {/* Ambient background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-light-teal opacity-[0.07] blur-3xl pointer-events-none" />

            {/* Main showcase card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, type: 'spring', stiffness: 120, damping: 20 }}
              whileHover={{ scale: 1.02, boxShadow: '0 25px 60px rgba(7, 92, 81, 0.12)' }}
              className="bg-white rounded-card shadow-xl p-8 w-full max-w-[380px] relative z-10"
            >
              {/* Avatar + verified badge */}
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-light-teal flex items-center justify-center">
                    <User className="h-10 w-10 text-primary-teal" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-success flex items-center justify-center border-2 border-white">
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              </div>

              {/* Caregiver info from data */}
              <p className="font-display text-xl text-primary-teal font-bold text-center">
                {showcaseCaregiver.name}
              </p>
              <p className="font-body text-sm text-text-secondary text-center mt-1">
                {showcaseLabel}
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center gap-1.5 mt-3">
                <Star className="h-4 w-4 text-amber fill-amber" />
                <span className="font-mono text-sm font-semibold text-text-primary">
                  {showcaseCaregiver.rating}
                </span>
              </div>

              {/* Status pill */}
              <div className="flex justify-center mt-3">
                <span className="inline-flex items-center gap-1.5 bg-light-teal text-primary-teal rounded-full py-1.5 px-3.5 font-body text-xs font-semibold">
                  <Zap className="h-3.5 w-3.5" />
                  Matched in seconds
                </span>
              </div>
            </motion.div>

            {/* Floating trust badges — hidden on mobile, visible on lg */}
            <motion.div
              className="hidden lg:flex absolute top-[5%] left-[-5%] z-20 items-center gap-2 bg-white rounded-full shadow-md py-2.5 px-4"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity, delay: 0 }}
              whileHover={{ scale: 1.08, boxShadow: '0 8px 25px rgba(0,0,0,0.12)' }}
            >
              <ShieldCheck className="h-4 w-4 text-primary-teal" />
              <span className="font-body text-xs font-semibold text-text-primary">Background Verified</span>
            </motion.div>

            <motion.div
              className="hidden lg:flex absolute top-[10%] right-[-8%] z-20 items-center gap-2 bg-white rounded-full shadow-md py-2.5 px-4"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, ease: 'easeInOut', repeat: Infinity, delay: 0.5 }}
              whileHover={{ scale: 1.08, boxShadow: '0 8px 25px rgba(0,0,0,0.12)' }}
            >
              <CalendarCheck className="h-4 w-4 text-primary-teal" />
              <span className="font-body text-xs font-semibold text-text-primary">Available Today</span>
            </motion.div>

            <motion.div
              className="hidden lg:flex absolute bottom-[-5%] left-[10%] z-20 items-center gap-2 bg-white rounded-full shadow-md py-2.5 px-4"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
              whileHover={{ scale: 1.08, boxShadow: '0 8px 25px rgba(0,0,0,0.12)' }}
            >
              <Users className="h-4 w-4 text-primary-teal" />
              <span className="font-body text-xs font-semibold text-text-primary">Trusted by 50,000+ Families</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Services Section ─── */}
      <section id="services" className="bg-white px-4 md:px-12 py-20">
        <div className="max-w-[1200px] mx-auto">
          <RevealOnScroll>
            <h2 className="font-display text-3xl text-primary-teal font-bold text-center">
              Three ways we help
            </h2>
            <p className="font-body text-text-secondary text-center mt-2 mb-14">
              Each caregiver is matched to your specific need.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.id];
              return (
                <RevealOnScroll key={service.id} delay={0.1 * i}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="bg-warm-sand rounded-card p-8 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="inline-block bg-light-teal rounded-chip p-3">
                      <Icon className="h-8 w-8 text-primary-teal" />
                    </div>
                    <h3 className="font-body font-semibold text-xl text-text-primary mt-5">
                      {service.name}
                    </h3>
                    <p className="font-body text-sm text-text-secondary mt-2">
                      {service.hook}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {service.canDo.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="font-mono text-xs bg-white rounded-full py-1 px-2.5 text-text-secondary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── How it Works Section ─── */}
      <section id="how-it-works" className="scroll-mt-20 bg-warm-sand px-4 md:px-12 py-20">
        <div className="max-w-[1200px] mx-auto">
          <RevealOnScroll>
            <h2 className="font-display text-3xl text-primary-teal font-bold text-center">
              How it works
            </h2>
            <p className="font-body text-text-secondary text-center mt-2 mb-14">
              From request to care, in six simple steps.
            </p>
          </RevealOnScroll>

          {/* Desktop: horizontal step flow */}
          <div className="hidden lg:flex items-start">
            {howItWorksSteps.map((step, i) => (
              <RevealOnScroll key={step.title} delay={0.08 * i} className="flex items-start flex-1">
                <div className="flex items-start flex-1">
                  {/* Step column */}
                  <div className="flex flex-col items-center text-center w-full">
                    <span className="font-mono text-xs text-text-muted mb-2">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="w-14 h-14 rounded-full bg-light-teal flex items-center justify-center">
                      <step.icon className="h-6 w-6 text-primary-teal" />
                    </div>
                    <h3 className="font-body font-semibold text-base text-text-primary mt-3">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-text-secondary mt-1 max-w-[160px]">
                      {step.desc}
                    </p>
                  </div>
                  {/* Connector line */}
                  {i < howItWorksSteps.length - 1 && (
                    <div className="flex items-center h-14 pt-6">
                      <div className="w-full min-w-[20px] h-0.5 bg-light-teal" />
                    </div>
                  )}
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Mobile: vertical timeline */}
          <div className="lg:hidden relative pl-10">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-light-teal" />

            {howItWorksSteps.map((step, i) => (
              <RevealOnScroll key={step.title} delay={0.08 * i}>
                <div className="relative pb-8 last:pb-0">
                  {/* Step badge */}
                  <div className="absolute -left-10 top-0 flex flex-col items-center">
                    <span className="font-mono text-xs text-text-muted mb-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-light-teal flex items-center justify-center z-10">
                      <step.icon className="h-5 w-5 text-primary-teal" />
                    </div>
                  </div>
                  {/* Text */}
                  <div className="ml-4 pt-1">
                    <h3 className="font-body font-semibold text-base text-text-primary">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-text-secondary mt-1">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={0.5}>
            <div className="mt-12 max-w-xs mx-auto">
              <PrimaryButton onClick={handleStartBooking}>Start Your Booking</PrimaryButton>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ─── Our Caregivers Section ─── */}
      <section id="our-caregivers" className="scroll-mt-20 bg-light-teal/20 px-4 md:px-12 py-20">
        <div className="max-w-[1000px] mx-auto">
          <RevealOnScroll>
            <h2 className="font-display text-3xl text-primary-teal font-bold text-center">
              Meet our caregivers
            </h2>
            <p className="font-body text-text-secondary text-center mt-2 mb-12">
              Verified, trained professionals — matched to your exact need.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {caregivers.map((cg, i) => (
              <RevealOnScroll key={cg.name} delay={0.1 * i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-card p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full bg-light-teal flex items-center justify-center mx-auto">
                    <User className="h-7 w-7 text-primary-teal" />
                  </div>
                  {/* Name */}
                  <p className="font-body font-semibold text-lg text-text-primary text-center mt-3">
                    {cg.name}
                  </p>
                  {/* Specialty */}
                  <p className="font-body text-sm text-text-secondary text-center mt-0.5">
                    {getCaregiverSpecialistLabel(cg.specialistType)}
                  </p>
                  {/* Stats */}
                  <div className="flex items-center justify-center gap-3 mt-3">
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-amber fill-amber" />
                      <span className="font-mono text-sm font-semibold">{cg.rating}</span>
                    </span>
                    <span className="text-text-muted text-xs">·</span>
                    <span className="font-body text-sm text-text-secondary">
                      {cg.experienceYears} yrs
                    </span>
                  </div>
                  {/* Languages */}
                  <p className="font-body text-xs text-text-muted text-center mt-2">
                    {cg.languages.join(' · ')}
                  </p>
                  {/* Verified badge */}
                  <div className="flex justify-center mt-3">
                    <span className="inline-flex items-center gap-1 bg-success/10 text-success rounded-full py-1 px-2.5">
                      <CheckCircle className="h-3 w-3" />
                      <span className="font-body text-xs font-semibold">Verified</span>
                    </span>
                  </div>
                </motion.div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={0.6}>
            <p className="font-body text-sm text-text-secondary italic text-center mt-10">
              ...and many more verified caregivers ready to help.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* ─── Full Pricing Table Section ─── */}
      <section className="bg-white px-4 md:px-12 py-20">
        <div className="max-w-[900px] mx-auto">
          <RevealOnScroll>
            <h2 className="font-display text-3xl text-primary-teal font-bold text-center">
              Simple, transparent pricing
            </h2>
            <p className="font-body text-text-secondary text-center mt-2 mb-12">
              Pick a duration, see the price upfront. No hidden fees, no surprises.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {pricingTiers.map((tier) => (
                <div key={tier.durationMinutes} className="bg-warm-sand rounded-chip p-4 text-center">
                  <span className="font-body font-semibold text-sm text-text-primary block">
                    {tier.label}
                  </span>
                  <span className="font-mono text-lg font-bold text-primary-teal block mt-1">
                    ₹{tier.price}
                  </span>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ─── Final CTA Strip ─── */}
      <section className="bg-primary-teal px-4 md:px-12 py-20 text-center">
        <RevealOnScroll>
          <h2 className="font-display text-4xl text-white font-bold">
            Let's care better, together.
          </h2>
          <p className="font-body text-white/80 mt-3">
            Verified caregivers, ready when you need them.
          </p>
          <div className="mt-7 inline-block">
            <button
              type="button"
              onClick={handleStartBooking}
              className="py-4 px-10 rounded-card font-body font-semibold text-base
                bg-white text-primary-teal hover:bg-white/90 transition-colors cursor-pointer"
            >
              Start Booking
            </button>
          </div>
        </RevealOnScroll>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-text-primary px-4 md:px-12 py-10 text-center">
        <span className="font-display text-lg text-white block">Karuna</span>
        <p className="font-body text-xs text-white/60 mt-2">
          Care infrastructure for families. Verified. Trained. On-demand.
        </p>
        <p className="font-body text-xs text-white/40 mt-1">
          © 2026 Karuna Technologies Pvt. Ltd.
        </p>
      </footer>
    </div>
  );
}

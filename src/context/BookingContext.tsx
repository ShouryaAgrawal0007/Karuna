import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface MatchedCaregiver {
  name: string;
  specialistLabel: string;
  rating: number;
  distanceKm: number;
  languages: string[];
  experienceYears: number;
}

export interface BookingState {
  service: 'senior' | 'mom-baby' | 'recovery' | null;
  recipient: 'Senior' | 'Mother' | 'Baby' | 'Recovering Patient' | null;
  caregiverGenderPref: 'Female' | 'Male' | 'No Preference' | null;
  date: Date | null;
  time: string | null;
  durationMinutes: number | null;
  price: number | null;
  otpVerified: boolean;
  matchedCaregiver: MatchedCaregiver | null;
  bookingId: string | null;
}

export interface BookingHistoryEntry {
  bookingId: string;
  service: BookingState['service'];
  recipient: BookingState['recipient'];
  caregiverGenderPref: BookingState['caregiverGenderPref'];
  date: string | null;
  time: string | null;
  durationMinutes: number | null;
  price: number | null;
  matchedCaregiver: MatchedCaregiver | null;
  confirmedAt: string;
}

export interface BookingContextValue extends BookingState {
  setService: (service: BookingState['service']) => void;
  setRecipient: (recipient: BookingState['recipient']) => void;
  setCaregiverGenderPref: (pref: BookingState['caregiverGenderPref']) => void;
  setDate: (date: BookingState['date']) => void;
  setTime: (time: BookingState['time']) => void;
  setDurationMinutes: (duration: BookingState['durationMinutes']) => void;
  setPrice: (price: BookingState['price']) => void;
  setOtpVerified: (verified: boolean) => void;
  setMatchedCaregiver: (caregiver: BookingState['matchedCaregiver']) => void;
  setBookingId: (id: BookingState['bookingId']) => void;
  clearActiveBooking: () => void;
  saveBookingToHistory: () => void;
  getBookingHistory: () => BookingHistoryEntry[];
}

const STORAGE_KEY = 'karuna_active_booking';
const HISTORY_KEY = 'karuna_booking_history';

const defaultState: BookingState = {
  service: null,
  recipient: null,
  caregiverGenderPref: null,
  date: null,
  time: null,
  durationMinutes: null,
  price: null,
  otpVerified: false,
  matchedCaregiver: null,
  bookingId: null,
};

function loadFromStorage(): BookingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      service: parsed.service ?? null,
      recipient: parsed.recipient ?? null,
      caregiverGenderPref: parsed.caregiverGenderPref ?? null,
      date: parsed.date ? new Date(parsed.date) : null,
      time: parsed.time ?? null,
      durationMinutes: parsed.durationMinutes ?? null,
      price: parsed.price ?? null,
      otpVerified: parsed.otpVerified ?? false,
      matchedCaregiver: parsed.matchedCaregiver ?? null,
      bookingId: parsed.bookingId ?? null,
    };
  } catch {
    return defaultState;
  }
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const initial = loadFromStorage();

  const [service, setService] = useState<BookingState['service']>(initial.service);
  const [recipient, setRecipient] = useState<BookingState['recipient']>(initial.recipient);
  const [caregiverGenderPref, setCaregiverGenderPref] = useState<BookingState['caregiverGenderPref']>(initial.caregiverGenderPref);
  const [date, setDate] = useState<BookingState['date']>(initial.date);
  const [time, setTime] = useState<BookingState['time']>(initial.time);
  const [durationMinutes, setDurationMinutes] = useState<BookingState['durationMinutes']>(initial.durationMinutes);
  const [price, setPrice] = useState<BookingState['price']>(initial.price);
  const [otpVerified, setOtpVerified] = useState<boolean>(initial.otpVerified);
  const [matchedCaregiver, setMatchedCaregiver] = useState<BookingState['matchedCaregiver']>(initial.matchedCaregiver);
  const [bookingId, setBookingId] = useState<BookingState['bookingId']>(initial.bookingId);

  // Persist to localStorage on every state change
  useEffect(() => {
    const state: BookingState = {
      service,
      recipient,
      caregiverGenderPref,
      date,
      time,
      durationMinutes,
      price,
      otpVerified,
      matchedCaregiver,
      bookingId,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [service, recipient, caregiverGenderPref, date, time, durationMinutes, price, otpVerified, matchedCaregiver, bookingId]);

  function clearActiveBooking() {
    setService(null);
    setRecipient(null);
    setCaregiverGenderPref(null);
    setDate(null);
    setTime(null);
    setDurationMinutes(null);
    setPrice(null);
    setOtpVerified(false);
    setMatchedCaregiver(null);
    setBookingId(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  function saveBookingToHistory() {
    if (!bookingId) return;
    const entry: BookingHistoryEntry = {
      bookingId,
      service,
      recipient,
      caregiverGenderPref,
      date: date ? date.toISOString() : null,
      time,
      durationMinutes,
      price,
      matchedCaregiver,
      confirmedAt: new Date().toISOString(),
    };
    const existing = getBookingHistory();
    // Prevent duplicate entries for the same bookingId
    if (existing.some((e) => e.bookingId === bookingId)) return;
    existing.push(entry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(existing));
  }

  function getBookingHistory(): BookingHistoryEntry[] {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as BookingHistoryEntry[];
    } catch {
      return [];
    }
  }

  const value: BookingContextValue = {
    service,
    recipient,
    caregiverGenderPref,
    date,
    time,
    durationMinutes,
    price,
    otpVerified,
    matchedCaregiver,
    bookingId,
    setService,
    setRecipient,
    setCaregiverGenderPref,
    setDate,
    setTime,
    setDurationMinutes,
    setPrice,
    setOtpVerified,
    setMatchedCaregiver,
    setBookingId,
    clearActiveBooking,
    saveBookingToHistory,
    getBookingHistory,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}

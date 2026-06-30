import { useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function BookingHeader() {
  const navigate = useNavigate();
  const { service, bookingId, clearActiveBooking } = useBooking();

  const hasInProgress = service !== null && bookingId === null;

  function handleExitClick() {
    if (hasInProgress) {
      const confirmed = window.confirm(
        'Continue this booking later? Your progress will be saved and you can resume anytime from the home page.'
      );
      if (confirmed) {
        navigate('/');
      }
    } else {
      navigate('/');
    }
  }

  function handleStartOver() {
    const confirmed = window.confirm(
      'Start over? This will clear your current selections and you\'ll begin from Step 1.'
    );
    if (confirmed) {
      clearActiveBooking();
      navigate('/choose-service');
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        <button
          type="button"
          onClick={handleExitClick}
          className="font-display text-xl font-bold text-primary-teal cursor-pointer"
        >
          Karuna
        </button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExitClick}
            className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-text-secondary hover:text-error transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Exit to Home
          </button>
          <div className="h-4 border-l border-text-muted/30" />
          <button
            type="button"
            onClick={handleStartOver}
            className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-text-muted hover:text-error transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Start Over
          </button>
        </div>
      </div>
    </header>
  );
}

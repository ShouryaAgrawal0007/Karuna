import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import LandingPage from './pages/LandingPage';
import ServiceSelection from './pages/ServiceSelection';
import CareDetails from './pages/CareDetails';
import BookingDetails from './pages/BookingDetails';
import ScopeDeclaration from './pages/ScopeDeclaration';
import FindingCaregiver from './pages/FindingCaregiver';
import BookingConfirmed from './pages/BookingConfirmed';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <div className="min-h-screen relative">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/choose-service" element={<ServiceSelection />} />
            <Route path="/care-details" element={<CareDetails />} />
            <Route path="/booking-details" element={<BookingDetails />} />
            <Route path="/scope-declaration" element={<ScopeDeclaration />} />
            <Route path="/finding-caregiver" element={<FindingCaregiver />} />
            <Route path="/confirmed" element={<BookingConfirmed />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </BookingProvider>
  );
}

export default App;

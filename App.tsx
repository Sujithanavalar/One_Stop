
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';
import Landing from './pages/Landing';
import Language from './pages/Language';
import VoiceInput from './pages/VoiceInput';
import ProfileConfirm from './pages/ProfileConfirm';
import ProfileForm from './pages/ProfileForm';
import ScoreDashboard from './pages/ScoreDashboard';
import Simulator from './pages/Simulator';
import Calculator from './pages/Calculator';
import Roadmap from './pages/Roadmap';
import Schemes from './pages/Schemes';
import GapAnalyzer from './pages/GapAnalyzer';
import Centers from './pages/Centers';
import SHGDashboard from './pages/SHGDashboard';
import PredatoryAlert from './pages/PredatoryAlert';
import IncomeSmoother from './pages/IncomeSmoother';
import CreditJourney from './pages/CreditJourney';
import PrivacySettings from './pages/PrivacySettings';
import Register from './pages/Register';
import SplashScreen from './components/layout/SplashScreen';

// Auth guard wrapper — redirects to /register if not authenticated
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/register" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <HashRouter>
      <div className="max-w-[500px] mx-auto min-h-screen bg-deep shadow-2xl overflow-x-hidden relative">
        {showSplash && <SplashScreen />}
        <Routes>
          {/* Public route */}
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route path="/" element={<ProtectedRoute><Language /></ProtectedRoute>} />
          <Route path="/landing" element={<ProtectedRoute><Landing /></ProtectedRoute>} />
          <Route path="/profile-form" element={<ProtectedRoute><ProfileForm /></ProtectedRoute>} />
          <Route path="/profile-confirm" element={<ProtectedRoute><ProfileConfirm /></ProtectedRoute>} />
          <Route path="/score-dashboard" element={<ProtectedRoute><ScoreDashboard /></ProtectedRoute>} />
          <Route path="/schemes" element={<ProtectedRoute><Schemes /></ProtectedRoute>} />
          <Route path="/schemes/:schemeId" element={<ProtectedRoute><GapAnalyzer /></ProtectedRoute>} />
          <Route path="/gap-analysis/:schemeId" element={<ProtectedRoute><GapAnalyzer /></ProtectedRoute>} />
          <Route path="/service-centers" element={<ProtectedRoute><Centers /></ProtectedRoute>} />
          <Route path="/simulator" element={<ProtectedRoute><Simulator /></ProtectedRoute>} />
          <Route path="/calculator" element={<ProtectedRoute><Calculator /></ProtectedRoute>} />
          <Route path="/roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
          <Route path="/shg-dashboard" element={<ProtectedRoute><SHGDashboard /></ProtectedRoute>} />
          <Route path="/predatory-alert" element={<ProtectedRoute><PredatoryAlert /></ProtectedRoute>} />
          <Route path="/credit-journey" element={<ProtectedRoute><CreditJourney /></ProtectedRoute>} />
          <Route path="/income-smoother" element={<ProtectedRoute><IncomeSmoother /></ProtectedRoute>} />
          <Route path="/privacy-settings" element={<ProtectedRoute><PrivacySettings /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;

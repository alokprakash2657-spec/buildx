import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingChatbot } from './components/common/FloatingChatbot';
import { HomePage } from './pages/HomePage';
import { DesignsPage } from './pages/DesignsPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { UploadSitePage } from './pages/UploadSitePage';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { AboutPage, ContactPage, LegalPage, ServicesPage } from './pages/InfoPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const [favorites, setFavorites] = useState<string[]>(['DES-201']);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-slate-50 text-[#142B46]">
        {/* 1. Navigation Bar */}
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage favorites={favorites} onToggleFavorite={toggleFavorite} />} />
            <Route path="/designs" element={<DesignsPage favorites={favorites} onToggleFavorite={toggleFavorite} />} />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/upload-site" element={<UploadSitePage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
            <Route path="/terms" element={<LegalPage title="Terms and Conditions" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        {/* 13. Footer */}
        <Footer />
        {/* 14. Floating AI Chatbot */}
        <FloatingChatbot />
      </div>
    </BrowserRouter>
  );
};

export default App;

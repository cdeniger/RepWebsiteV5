
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProcessPage from './pages/ProcessPage';
import CommunityPage from './pages/CommunityPage';
import ContactPage from './pages/ContactPage';
import DiagnosticPage from './pages/DiagnosticPage';

import BrandLogo from './components/BrandLogo';
import LoginModal from './components/LoginModal';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen font-serif text-oxford selection:bg-signal selection:text-white bg-bone">
        <Header onLoginClick={() => setIsLoginOpen(true)} />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/diagnostic" element={<DiagnosticPage />} />
          </Routes>
        </main>

        <footer id="contact" className="py-12 px-6 bg-bone border-t border-oxford/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
              <BrandLogo />
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] text-oxford/40 max-w-md ml-auto leading-relaxed">
                Human-Led, AI-Enabled. Data is confidential and never used to train public models.
                Strategic judgment is always human-reviewed.
              </p>
              <p className="font-mono text-[10px] text-oxford/40 mt-4">
                © {new Date().getFullYear()} Rep. Career Management.
              </p>
            </div>
          </div>
        </footer>

        <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </div>
    </Router>
  );
}

export default App;

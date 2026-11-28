import React, { useState } from 'react';
import { EmergencyHelpModal } from '../components/EmergencyHelpModal';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export function MainLayout({ children }) {
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-derash-bg text-derash-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-derash-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        ወደ ዋናው ይዘት እለፍ
      </a>

      <Navbar onOpenEmergencyHelp={() => setEmergencyModalOpen(true)} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      <EmergencyHelpModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
      />
    </div>
  );
}

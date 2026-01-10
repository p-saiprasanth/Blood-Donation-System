import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { DonorRegistrationForm } from './components/DonorRegistrationForm';
import { EmergencyRequestForm } from './components/EmergencyRequestForm';
import { DonorListView } from './components/DonorListView';
import { ToastNotification } from './components/ToastNotification';
import { ToastType } from './types';

function App(): React.ReactElement {
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 5000); // Hide toast after 5 seconds
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow container mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<HomeSection />} />
            <Route path="/register" element={<DonorRegistrationForm showToast={showToast} />} />
            <Route path="/request-blood" element={<EmergencyRequestForm showToast={showToast} />} />
            <Route path="/donors" element={<DonorListView showToast={showToast} />} />
          </Routes>
        </main>
        {toast && <ToastNotification message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </HashRouter>
  );
}

export default App;
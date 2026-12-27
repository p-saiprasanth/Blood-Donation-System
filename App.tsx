import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { DonorRegistrationForm } from './components/DonorRegistrationForm';
import EmergencyRequestForm from './EmergencyRequestForm';
import { DonorListView } from './components/DonorListView';
import { ToastNotification } from './components/ToastNotification';
import { ToastType } from './types';

export default function App() {
  const [toast,setToast] = useState<{ message: string; type: ToastType } | null>(null);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null),5000);
    return () => window.clearTimeout(timer);
  },[toast]);
  const showToast = (message: string,type: ToastType) => setToast({message,type});
  return <HashRouter>
    <Navbar />
    <main className="shell main">
      <Routes>
        <Route path="/" element={<HomeSection />} />
        <Route path="/register" element={<DonorRegistrationForm showToast={showToast} />} />
        <Route path="/request-blood" element={<EmergencyRequestForm />} />
        <Route path="/donors" element={<DonorListView />} />
        <Route path="*" element={<HomeSection />} />
      </Routes>
      {toast && <ToastNotification message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </main>
    <footer className="shell foot">Synthetic demo only. Not an operational medical service.</footer>
  </HashRouter>;
}

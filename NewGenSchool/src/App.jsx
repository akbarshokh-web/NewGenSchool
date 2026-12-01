import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import RoleSelector from './components/auth/RoleSelector';
import LoginModal from './components/auth/LoginModal';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Toast from './components/common/Toast';
import DashboardRouter from './components/DashboardRouter';
import UzbekOrthography from './components/common/UzbekOrthography';

function AppShell() {
  const { role, setRole, section, setSection, toast, closeToast, notify } = useApp();
  const [pendingRole, setPendingRole] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLoginSuccess = (selectedRole) => {
    setRole(selectedRole);
    setPendingRole('');
    setSection('Umumiy koвЂrinish');
    notify(`${selectedRole} kabinetiga xush kelibsiz!`, 'success');
  };

  if (!role) {
    return (
      <>
        <RoleSelector
          onSelectRole={(chosen) => setPendingRole(chosen)}
          onSelectStaffSubRole={(staffRole) => setPendingRole(staffRole)}
        />
        {pendingRole && (
          <LoginModal
            key={pendingRole}
            role={pendingRole}
            onClose={() => setPendingRole('')}
            onSuccess={handleLoginSuccess}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-72 flex flex-col min-h-screen">
        <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${role}-${section}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <DashboardRouter />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 font-medium">
          <span>В© 2026 NewGen School В· Yagona taвЂ™lim, IoT, AI va iqtisodiyot ekotizimi</span>
          <span>OвЂzbekiston В· Cyberpunk-Clean EdTech Platformasi</span>
        </footer>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <UzbekOrthography>
        <AppShell />
      </UzbekOrthography>
    </AppProvider>
  );
}

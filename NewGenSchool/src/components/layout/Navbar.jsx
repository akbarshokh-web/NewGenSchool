import Sticker from '../common/Sticker';
import {
  Coins,
  Bell,
  LogOut,
  Menu,
  ChevronRight,
  Sun,
  Moon
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Navbar({ onToggleSidebar }) {
  const {
    role,
    setRole,
    section,
    setSection,
    currentUser,
    coins,
    audioAlerts,
    sosAlerts,
    darkMode,
    setDarkMode,
    notify
  } = useApp();

  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);
  const unreadAlertsCount =
    audioAlerts.filter((a) => !a.resolved).length +
    (['Psixolog', 'Direktor', 'Zavuch'].includes(role)
      ? sosAlerts.filter((s) => s.status !== 'Hal qilingan').length
      : 0);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b-2 border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          type="button"
          className="lg:hidden p-2 text-slate-600 hover:text-purple-600 hover:bg-purple-50 dark:text-slate-300 dark:hover:bg-slate-800 rounded-xl transition-colors"
          aria-label="Menyuni ochish"
        >
          <Menu size={22} className="stroke-[2.3]" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-500">
          <span className="text-slate-600 dark:text-slate-300">NewGen School</span>
          <ChevronRight size={14} className="stroke-[2.5]" />
          <span className="text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-md border border-purple-200 dark:border-purple-800">
            {section}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* EduCoin Hisoblagichi */}
        <button
          type="button"
          onClick={() => notify(`EduCoin balansingiz: ${coins} EC. Bozorda yoki bufetda ishlating`, 'info')}
          className="cursor-pointer group flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-700 rounded-xl shadow-[2px_2px_0px_#d97706] hover:scale-105 active:scale-95 transition-all"
        >
          <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-amber-950 shadow-inner">
            <Coins size={12} className="stroke-[2.8]" />
          </div>
          <span className="text-xs font-black text-amber-900 dark:text-amber-200">
            {coins} <span className="text-[10px] text-amber-700 dark:text-amber-400">EC</span>
          </span>
        </button>

        {/* Cyberpunk Dark / Light tugmasi */}
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 text-slate-600 hover:text-purple-600 hover:bg-purple-50 dark:text-slate-300 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors"
          title={darkMode ? 'YorugвЂ rejim' : 'Tungi Cyberpunk rejim'}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Bildirishnomalar */}
        <button
          type="button"
          onClick={() => {
            if (isSuperAdmin) setSection('ESP32 IoT & Audio Jonli Oqim');
            else if (role === 'Psixolog') setSection('Anonim Anti-Bulling SOS');
            notify(`Sizda ${unreadAlertsCount} ta faol bildirishnoma mavjud`, 'warning');
          }}
          className="relative p-2 text-slate-600 hover:text-purple-600 hover:bg-purple-50 dark:text-slate-300 dark:hover:bg-slate-800 rounded-xl transition-all border border-slate-200 dark:border-slate-800"
          title="Bildirishnomalar"
        >
          <Bell size={18} className="stroke-[2.2]" />
          {unreadAlertsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-slate-900 animate-pulse">
              {unreadAlertsCount}
            </span>
          )}
        </button>

        {/* Profil qisqacha ko'rinishi */}
        <div className="hidden md:flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-purple-600 text-white font-black text-xs flex items-center justify-center border-2 border-purple-700 shadow-sm">
            {currentUser?.avatar || 'NG'}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-slate-800 dark:text-slate-100 leading-tight">
                {currentUser?.name}
              </span>
              <Sticker tone={isSuperAdmin ? 'lavender' : 'mint'} size="sm">
                {isSuperAdmin ? 'SUPER ADMIN' : role}
              </Sticker>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">
              {role === 'OвЂquvchi' ? currentUser?.grade : isSuperAdmin ? 'ToвЂliq vakolat' : currentUser?.title || role}
            </span>
          </div>
        </div>

        {/* Profilni almashtirish */}
        <button
          type="button"
          onClick={() => setRole('')}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-all"
          title="Rolni oвЂzgartirish"
        >
          <LogOut size={14} className="stroke-[2.3]" />
          <span className="hidden sm:inline">Rolni almashtirish</span>
        </button>
      </div>
    </header>
  );
}

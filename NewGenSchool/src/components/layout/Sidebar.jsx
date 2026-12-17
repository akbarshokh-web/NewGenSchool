import Sticker from '../common/Sticker';
import {
  School,
  LayoutDashboard,
  BrainCircuit,
  Eye,
  Leaf,
  ShoppingBag,
  UtensilsCrossed,
  Boxes,
  ShieldAlert,
  HeartHandshake,
  CalendarDays,
  Activity,
  UsersRound,
  Volume2,
  FileCheck2,
  Radio,
  SlidersHorizontal,
  Coins,
  Cpu,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Sidebar({ isOpen, onClose }) {
  const { role, section, setSection, whispers, audioAlerts, sosAlerts } = useApp();

  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);

  const getNavItems = () => {
    if (role === 'OвЂquvchi') {
      return [
        { label: 'Umumiy koвЂrinish', icon: LayoutDashboard },
        { label: 'NewGen Study & AI', icon: BrainCircuit, badge: 'AI Sokrat' },
        { label: 'Kamera & Inklyuziv', icon: Eye, badge: 'Surdo' },
        { label: 'Eco & IoT + Daraxt', icon: Leaf, badge: '+EC' },
        { label: 'NewGen Market', icon: ShoppingBag },
        { label: 'Aqlli Bufet', icon: UtensilsCrossed },
        { label: 'Virtual Sinf & Kasb', icon: Boxes },
        { label: 'Safe & SOS', icon: ShieldAlert, badge: 'SOS' }
      ];
    }

    if (role === 'Ota-ona') {
      return [
        { label: 'Umumiy koвЂrinish', icon: LayoutDashboard },
        { label: 'Farzand davomati & Jadval', icon: CalendarDays },
        { label: 'Qomat va Salomatlik', icon: Activity, badge: '94%' },
        { label: 'EduCoin & Xaridlar', icon: ShoppingBag },
        { label: 'Ustoz va Psixolog bilan aloqa', icon: HeartHandshake }
      ];
    }

    if (role === 'Ustoz') {
      const activeWhispersCount = whispers.reduce((acc, w) => acc + w.count, 0);
      return [
        { label: 'Umumiy koвЂrinish', icon: LayoutDashboard },
        { label: 'Sinf monitoringi', icon: UsersRound },
        { label: 'Tovushsiz Shivir', icon: Volume2, count: activeWhispersCount },
        { label: 'AI Test generatori', icon: BrainCircuit, badge: 'Tezkor' },
        { label: 'Dars jadvali & Faollik', icon: CalendarDays },
        { label: 'Sinf Shovqin Signallari', icon: Radio },
        { label: 'ESP32 qurilmalarini boshqarish', icon: Cpu },
        { label: 'ESP32-S3-CAM o‘rnatish', icon: Cpu },
        { label: 'O‘quvchilar bazasi', icon: UsersRound },
        { label: 'Parolni o‘zgartirish', icon: SlidersHorizontal },
        { label: 'EduCoin boshqaruvi', icon: Coins, badge: 'Yangi' }
      ];
    }

    if (role === 'Psixolog') {
      const activeSOS = sosAlerts.filter((s) => s.status !== 'Hal qilingan').length;
      return [
        { label: 'Umumiy koвЂrinish', icon: LayoutDashboard },
        { label: 'Anonim Anti-Bulling SOS', icon: ShieldAlert, count: activeSOS },
        { label: 'ESP32 Shovqin & Janjal', icon: Radio, badge: 'Jonli' },
        { label: 'Tartib buzuvchilar & Profilaktika', icon: UsersRound },
        { label: 'Suhbatlar rejasi', icon: FileCheck2 },
        { label: 'ESP32 qurilmalarini boshqarish', icon: Cpu },
        { label: 'ESP32-S3-CAM o‘rnatish', icon: Cpu },
        { label: 'O‘quvchilar bazasi', icon: UsersRound },
        { label: 'Parolni o‘zgartirish', icon: SlidersHorizontal },
        { label: 'EduCoin boshqaruvi', icon: Coins, badge: 'Yangi' }
      ];
    }

    // Zavuch & Direktor (SUPER ADMIN вЂ” barcha modullar ochiq)
    const pendingAlerts = audioAlerts.filter((a) => !a.resolved).length;
    return [
      { label: 'Umumiy koвЂrinish', icon: LayoutDashboard, badge: 'Boshqaruv' },
      { label: 'ESP32 IoT & Audio Jonli Oqim', icon: Radio, count: pendingAlerts },
      { label: 'ESP32 qurilmalarini boshqarish', icon: Cpu },
      { label: 'ESP32-S3-CAM o‘rnatish', icon: Cpu },
      { label: 'O‘quvchilar bazasi', icon: UsersRound },
      { label: 'Parolni o‘zgartirish', icon: SlidersHorizontal },
      { label: 'Tartib buzuvchilar & Bulling oqimi', icon: ShieldAlert },
      { label: 'Sinflar monitoringi & Eco-Ranking', icon: Leaf },
      { label: 'NewGen Study & AI', icon: BrainCircuit },
      { label: 'Kamera & Inklyuziv', icon: Eye },
      { label: 'NewGen Market & Bufet', icon: ShoppingBag },
      { label: 'Virtual Sinf & Kasb', icon: Boxes },
      { label: 'Moliyaviy hisobot & EduCoin aylanmasi', icon: Activity },
      { label: 'EduCoin boshqaruvi', icon: Coins, badge: 'Yangi' },
      { label: 'Tizim va Rollar Boshqaruvi', icon: SlidersHorizontal },
      { label: 'Foydalanuvchilar & Parollar', icon: UsersRound, badge: 'Admin' }
    ];
  };

  const navItems = getNavItems();

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r-2 border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-purple-600 border-2 border-purple-700 flex items-center justify-center text-white shadow-[2px_2px_0px_#4c1d95]">
                <School size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-base font-black text-slate-900 dark:text-white tracking-tight leading-none">
                  NEWGEN
                </h1>
                <p className="text-[9px] font-extrabold uppercase tracking-widest text-purple-600 dark:text-purple-400 mt-0.5">
                  School Ecosystem
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              type="button"
              className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mb-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between shrink-0">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                FAOL REJIM
              </span>
              <span className="text-xs font-black text-slate-800 dark:text-slate-200">
                {role}
              </span>
            </div>
            {isSuperAdmin && (
              <Sticker tone="lavender" icon="crown" size="sm">
                SUPER ADMIN
              </Sticker>
            )}
          </div>

          <nav className="space-y-1.5 overflow-y-auto pr-1 flex-1">
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-3 mb-2">
              Asosiy boвЂlimlar
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = section === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setSection(item.label);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all group ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-[2px_3px_0px_#4c1d95] translate-x-0.5'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-purple-50 dark:hover:bg-slate-800/80 hover:text-purple-600'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon
                      size={17}
                      className={`stroke-[2.2] shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-purple-600'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.count !== undefined && item.count > 0 && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          isActive
                            ? 'bg-white text-purple-700'
                            : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                    {item.badge && (
                      <span
                        className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase ${
                          isActive
                            ? 'bg-purple-800/60 text-purple-100'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50/60 dark:from-purple-950/40 dark:to-slate-800/60 border border-purple-200/80 dark:border-purple-800/60">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-purple-900 dark:text-purple-200">
                IoT & Ekotizim Yordami
              </span>
              <Sticker tone="lavender" icon="zap" size="sm">
                24/7
              </Sticker>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              Barcha sensorlar va AI modullari real vaqtda sinxronlangan.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

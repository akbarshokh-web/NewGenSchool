import { useState } from 'react';
import Sticker from '../common/Sticker';
import {
  GraduationCap,
  Heart,
  Users,
  ShieldAlert,
  Crown,
  BookOpen,
  ArrowRight,
  School,
  Lock,
  ChevronRight
} from 'lucide-react';
import { userProfiles } from '../../data/mockData.js';

export default function RoleSelector({ onSelectRole, onSelectStaffSubRole }) {
  const [showStaffPicker, setShowStaffPicker] = useState(false);

  const mainRoles = [
    {
      id: 'OвЂquvchi',
      title: "OвЂquvchi",
      desc: "Ali Valiyev В· 9-A sinf oвЂquvchisi",
      details: "Darslar, AI Sokrat, Al-Xorazmiy, NewGen Market, Eco-Tree va SOS tizimi",
      icon: GraduationCap,
      tone: 'lavender',
      stickerText: 'OвЂQUVCHI KABINETI',
      stickerIcon: 'sparkles'
    },
    {
      id: 'Ota-ona',
      title: "Ota-ona",
      desc: "Dilnoza Valiyeva В· Ota-ona nazorati",
      details: "Farzand davomati, qomat salomatligi, EduCoin xaridlari va ustozlar bilan aloqa",
      icon: Heart,
      tone: 'mint',
      stickerText: 'OTA-ONA PORTALI',
      stickerIcon: 'heart'
    },
    {
      id: 'Maktab jamoasi',
      title: "Maktab jamoasi",
      desc: "Ustoz, Psixolog, Zavuch, Direktor",
      details: "Pedagogik jamoa va Super Admin boshqaruv markazi",
      icon: Users,
      tone: 'yellow',
      stickerText: 'PEDAGOGIK JAMOASI',
      stickerIcon: 'crown'
    }
  ];

  const staffRoles = [
    {
      role: 'Ustoz',
      name: userProfiles['Ustoz'].name,
      sub: "Informatika va AI oвЂqituvchisi",
      icon: BookOpen,
      tone: 'lavender',
      isAdmin: false
    },
    {
      role: 'Psixolog',
      name: userProfiles['Psixolog'].name,
      sub: "Bosh psixolog В· Anti-Bulling markazi",
      icon: ShieldAlert,
      tone: 'pink',
      isAdmin: false
    },
    {
      role: 'Zavuch',
      name: userProfiles['Zavuch'].name,
      sub: "OвЂquv ishlari boвЂyicha direktor oвЂrinbosari",
      icon: Crown,
      tone: 'yellow',
      isAdmin: true
    },
    {
      role: 'Direktor',
      name: userProfiles['Direktor'].name,
      sub: "Maktab bosh direktori & Ekotizim rahbari",
      icon: Crown,
      tone: 'lavender',
      isAdmin: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Cyberpunk fon elementlari (SVG + gradientlar, hech qanday emoji yo'q) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-900/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400/10 dark:bg-emerald-900/15 rounded-full blur-3xl pointer-events-none" />

      {/* Brand & Header */}
      <div className="text-center max-w-3xl mb-10 z-10">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 border-2 border-purple-700 flex items-center justify-center text-white shadow-[3px_3px_0px_#4c1d95]">
            <School size={26} className="stroke-[2.5]" />
          </div>
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
              NEWGEN SCHOOL
            </h2>
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-purple-600 dark:text-purple-400">
              Yagona taвЂ™lim В· IoT В· AI va Iqtisodiyot ekotizimi
            </p>
          </div>
        </div>

        <div className="flex justify-center mb-3">
          <Sticker tone="lavender" icon="zap" size="md">
            YANGI AVLOD TAвЂ™LIM PLATFORMASI
          </Sticker>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-3">
          Kelajagingiz shu yerdan boshlanadi
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium max-w-xl mx-auto">
          Davom etish uchun oвЂzingizning profilingizni tanlang. Har bir rol oвЂzining ixtisoslashgan vositalari va interaktiv paneli bilan ochiladi.
        </p>
      </div>

      {/* 3 ta Asosiy Tanlov Kartasi */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl w-full z-10 mb-8">
        {mainRoles.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => {
                if (item.id === 'Maktab jamoasi') {
                  setShowStaffPicker(true);
                } else {
                  onSelectRole(item.id);
                }
              }}
              className="group relative cursor-pointer bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-[4px_6px_0px_#0f172a] hover:shadow-[7px_9px_0px_#9333ea] hover:border-purple-500 transition-all duration-200 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-950/50 border-2 border-purple-300 dark:border-purple-800 flex items-center justify-center text-purple-600 dark:text-purple-300 group-hover:scale-110 transition-transform">
                    <Icon size={28} className="stroke-[2.2]" />
                  </div>
                  <Sticker tone={item.tone} icon={item.stickerIcon} size="sm">
                    {item.stickerText}
                  </Sticker>
                </div>

                <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-3">
                  {item.desc}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {item.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-400">
                <span>Kabinetga kirish</span>
                <span className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <ArrowRight size={16} className="stroke-[2.5]" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Maktab Jamoasi (Lavozim tanlash) Sub-modal yoki Sub-grid */}
      {showStaffPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-[8px_10px_0px_#0f172a] animate-scale-up">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                    Maktab xodimlari portali
                  </h3>
                  <Sticker tone="lavender" size="sm">
                    XIZMAT DOIRASI
                  </Sticker>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Lavozimingizni tanlang. Direktor va Zavuch вЂ” toвЂliq SUPER ADMIN huquqlariga ega.
                </p>
              </div>
              <button
                onClick={() => setShowStaffPicker(false)}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100"
              >
                Ortga qaytish
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {staffRoles.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => {
                      setShowStaffPicker(false);
                      onSelectStaffSubRole(item.role);
                    }}
                    className="text-left bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-200 dark:border-slate-700/80 hover:border-purple-500 hover:bg-purple-50/50 dark:hover:bg-purple-950/30 rounded-2xl p-4 transition-all hover:scale-102 flex items-start gap-3.5 shadow-sm group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border flex items-center justify-center text-purple-600 shrink-0 shadow-sm group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Icon size={20} className="stroke-[2.2]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {item.role}
                        </span>
                        {item.isAdmin && (
                          <Sticker tone="lavender" icon="crown" size="sm">
                            SUPER ADMIN
                          </Sticker>
                        )}
                      </div>
                      <p className="text-xs font-bold text-purple-700 dark:text-purple-300 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {item.sub}
                      </p>
                    </div>
                    <ChevronRight size={18} className="text-slate-400 self-center shrink-0 group-hover:translate-x-1 transition-transform" />
                  </button>
                );
              })}
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl p-3.5 text-xs text-purple-800 dark:text-purple-300 font-medium flex items-center gap-2.5">
              <Lock size={16} className="shrink-0" />
              <span>
                Demo rejimida istalgan rolga parolsiz yoki oldindan toвЂldirilgan login orqali darhol kirish mumkin.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Pastki yozuv */}
      <footer className="text-center text-xs text-slate-400 font-medium z-10 flex items-center gap-4">
        <span>В© 2026 NewGen School Ecosystem</span>
        <span>вЂў</span>
        <span>OвЂzbekistonda taвЂ™limning yangi avlodi</span>
      </footer>
    </div>
  );
}

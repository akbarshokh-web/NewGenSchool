import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Sticker from '../common/Sticker';
import { ArrowRight, Cpu, CalendarCheck2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { IoTAPI, StudentAPI } from '../../api/api.js';

export default function HeroBanner() {
  const { role, currentUser, setSection } = useApp();
  const [liveCounts, setLiveCounts] = useState({ devices: null, students: null, noise: null });
  const bannerRef = useRef(null);
  const isStaff = ["Ustoz", "Psixolog", "Zavuch", "Direktor"].includes(role);
  useEffect(() => {
    if (!isStaff) return undefined;
    let active = true;
    Promise.all([IoTAPI.listDevices(), IoTAPI.listLogs(), StudentAPI.list()]).then(([deviceData, logData, studentData]) => {
      if (!active) return;
      if (!deviceData || !logData || !studentData) {
        setLiveCounts({ devices: null, students: null, noise: null });
        return;
      }
      const noise = logData?.logs?.find((log) => log.noiseDb != null)?.noiseDb ?? null;
      setLiveCounts({ devices: deviceData?.devices?.filter((device) => device.status === "faol").length ?? 0, students: studentData?.students?.length ?? 0, noise });
    }).catch(() => { if (active) setLiveCounts({ devices: null, students: null, noise: null }); });
    return () => { active = false; };
  }, [isStaff]);

  useGSAP(
    () => {
      gsap.from('.hero-anim', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out'
      });
    },
    { scope: bannerRef, dependencies: [role] }
  );

  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);

  const getGreeting = () => {
    if (role === 'OРІР‚Вquvchi') {
      return {
        title: `Xayrli kun, ${currentUser?.name?.split(' ')[0]}!`,
        sub: "O'quv materiallari va yordamchi modullarni shaxsiy kabinetingizdan oching.",
        sticker: "BILIM Р’В· TEXNOLOGIYA Р’В· KELAJAK",
        tone: "yellow",
        actionText: "AI bilan dars qilish",
        actionSection: "NewGen Study & AI"
      };
    }
    if (role === 'Ota-ona') {
      return {
        title: `Xush kelibsiz, ${currentUser?.name}!`,
        sub: "Farzand davomat tizimga ulanmaguncha ko'rsatilmaydi.",
        sticker: "OTA-ONA NAZORAT MARKAZI",
        tone: "mint",
        actionText: "Davomat va salomatlik",
        actionSection: "Farzand davomati & Jadval"
      };
    }
    if (role === 'Ustoz') {
      return {
        title: `Hurmatli ${currentUser?.name}!`,
        sub: "O'quvchilar ro'yxati maktab bazasidan olinadi. Davomat tizimga ulanmagan.",
        sticker: "PEDAGOGIK MONITORING",
        tone: "lavender",
        actionText: "Tovushsiz Shivirni koРІР‚Вrish",
        actionSection: "Tovushsiz Shivir"
      };
    }
    if (role === 'Psixolog') {
      return {
        title: `Xush kelibsiz, ${currentUser?.name}!`,
        sub: "ESP32 sahifasida haqiqiy sensor o'lchovlarini tekshiring.",
        sticker: "ANTI-BULLING & XAVFSIZLIK",
        tone: "pink",
        actionText: "SOS xabarlarini tekshirish",
        actionSection: "Anonim Anti-Bulling SOS"
      };
    }

    return {
      title: `Assalomu alaykum, ${currentUser?.name}!`,
      sub: "Ko'rsatkichlar backend bazasidan yuklanadi.",
      sticker: "SUPER ADMIN BOSHQARUV TIZIMI",
      tone: "lavender",
      actionText: "ESP32 Jonli Audio Oqimi",
      actionSection: "ESP32 IoT & Audio Jonli Oqim"
    };
  };

  const config = getGreeting();

  return (
    <div
      ref={bannerRef}
      className="relative overflow-hidden bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-9 border-2 border-purple-500/40 shadow-[6px_8px_0px_#4c1d95] mb-8"
    >
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-12 w-64 h-64 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="hero-anim flex items-center gap-2 mb-3 flex-wrap">
            <Sticker tone={config.tone} icon="sparkles" size="sm">
              {config.sticker}
            </Sticker>
            {isSuperAdmin && (
              <Sticker tone="lavender" icon="crown" size="sm">
                SUPER ADMIN
              </Sticker>
            )}
          </div>

          <h2 className="hero-anim text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-2.5">
            {config.title}
          </h2>

          <p className="hero-anim text-xs sm:text-sm text-purple-200/90 font-medium leading-relaxed mb-5">
            {config.sub}
          </p>

          <div className="hero-anim flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSection(config.actionSection)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-purple-900 hover:bg-purple-50 font-black text-xs rounded-xl shadow-[3px_3px_0px_#a855f7] hover:scale-105 active:scale-95 transition-all"
            >
              <span>{config.actionText}</span>
              <ArrowRight size={15} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        <div className="hero-anim grid grid-cols-2 gap-3 shrink-0 self-start lg:self-auto w-full lg:w-auto">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase text-purple-300">ESP32 Datchiklar</span>
              <Cpu size={16} className="text-emerald-400" />
            </div>
            <span className="text-xl font-black">{liveCounts.devices == null ? "-" : liveCounts.devices}</span>
            <span className="text-[10px] text-emerald-400 font-bold mt-1">
              {liveCounts.noise == null ? "Signal kutilmoqda" : "Shovqin: " + liveCounts.noise + " dB"}
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase text-purple-300">O'quvchilar bazasi</span>
              <CalendarCheck2 size={16} className="text-amber-400" />
            </div>
            <span className="text-xl font-black">{liveCounts.students == null ? "-" : liveCounts.students}</span>
            <span className="text-[10px] text-amber-300 font-bold mt-1">Davomat ma'lumoti hozircha mavjud emas</span>
          </div>
        </div>
      </div>
    </div>
  );
}

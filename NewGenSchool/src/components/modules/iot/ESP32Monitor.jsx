import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import AnimatedCounter from '../../common/AnimatedCounter';
import LottieBadge from '../../common/LottieBadge';
import { iotRadarAnimation } from '../../../data/lottieAnimations.js';
import {
  Radio,
  Volume2,
  Droplets,
  Wind,
  Thermometer,
  Play,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export default function ESP32Monitor() {
  const {
    role,
    sensor,
    triggerSensorEvent,
    audioAlerts,
    playingAlertId,
    playAudioStream,
    resolveAudioAlert
  } = useApp();

  const barsContainerRef = useRef(null);
  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);
  const canHearAllAudio = ['Direktor', 'Zavuch', 'Psixolog'].includes(role);

  // Ustoz faqat sinfga tegishli ogohlantirishlarni ko'radi, Direktor/Zavuch/Psixolog esa barchasini
  const visibleAudioAlerts = canHearAllAudio
    ? audioAlerts
    : role === 'Ustoz'
    ? audioAlerts.filter((a) => a.classRelevant)
    : [];

  // GSAP bilan jonli audio ekvalayzer animatsiyasi
  useGSAP(
    () => {
      if (!barsContainerRef.current) return;
      const bars = barsContainerRef.current.querySelectorAll('.eq-bar');
      gsap.to(bars, {
        scaleY: () => 0.3 + Math.random() * 0.9,
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        stagger: 0.08,
        ease: 'sine.inOut'
      });
    },
    { scope: barsContainerRef }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      <Panel
        title="ESP32 IoT & Audio Stream"
        sub={`Real vaqtda maktab sensorlari В· Oxirgi yangilanish: ${sensor.lastUpdated}`}
        sticker="48 / 48 DATCHIK ONLAYN"
        stickerTone="mint"
        stickerIcon="radio"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 p-3.5 rounded-2xl bg-slate-900 text-white border-2 border-purple-500/40">
          <div className="flex items-center gap-3">
            <LottieBadge animationData={iotRadarAnimation} size={42} />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-black">ESP32 Markaziy Shlyuz</span>
                <Sticker tone="cyan" size="sm">TELEMETRIYA FAOL</Sticker>
              </div>
              <span className="text-[11px] text-slate-300">
                Shovqin, CO2 mikroiqlim va suv sizishi datchiklari har 4 soniyada yangilanadi
              </span>
            </div>
          </div>

          {(isSuperAdmin || role === 'Psixolog') && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => triggerSensorEvent('noise')}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-extrabold flex items-center gap-1.5"
              >
                <Zap size={13} />
                <span>89 dB Shovqin testi</span>
              </button>
              <button
                type="button"
                onClick={() => triggerSensorEvent('leak')}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-extrabold flex items-center gap-1.5"
              >
                <Droplets size={13} />
                <span>Suv tomchilashi testi</span>
              </button>
            </div>
          )}
        </div>

        {/* Sensor Kartalari */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className={`p-4 rounded-2xl border-2 ${sensor.noise > 75 ? 'bg-rose-50 border-rose-400 dark:bg-rose-950/30' : 'bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Koridor / Sinf shovqini</span>
              <Volume2 size={18} className={sensor.noise > 75 ? 'text-rose-600' : 'text-purple-600'} />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              <AnimatedCounter value={sensor.noise} suffix=" dB" />
            </div>
            <span className={`text-[11px] font-bold mt-1 inline-block ${sensor.noise > 75 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {sensor.noise > 75 ? 'MeвЂ™yordan baland!' : 'Tinch muhit meвЂ™yorida'}
            </span>
          </div>

          <div className="p-4 rounded-2xl border-2 bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Sinf CO2 Mikroiqlimi</span>
              <Wind size={18} className="text-cyan-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              <AnimatedCounter value={sensor.co2} suffix=" ppm" />
            </div>
            <span className={`text-[11px] font-bold mt-1 inline-block ${sensor.co2 > 950 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {sensor.co2 > 950 ? 'Shamollatish tavsiya etiladi' : 'Toza havo aвЂ™lo darajada'}
            </span>
          </div>

          <div className={`p-4 rounded-2xl border-2 ${sensor.waterLeak ? 'bg-amber-50 border-amber-400 dark:bg-amber-950/30' : 'bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Suv oqishi / tomchilashi</span>
              <Droplets size={18} className={sensor.waterLeak ? 'text-amber-600 animate-bounce' : 'text-emerald-600'} />
            </div>
            <div className="text-xl font-black text-slate-900 dark:text-white">
              {sensor.waterLeak ? 'Tomchilash aniqlandi!' : 'Quruq (MeвЂ™yorda)'}
            </div>
            <span className="text-[11px] font-bold text-slate-500 mt-1 inline-block">
              ESP32-WATER-01..08 nazorati
            </span>
          </div>

          <div className="p-4 rounded-2xl border-2 bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Harorat & Namlik</span>
              <Thermometer size={18} className="text-orange-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {sensor.temperature}В°C В· {sensor.humidity}%
            </div>
            <span className="text-[11px] font-bold text-emerald-600 mt-1 inline-block">
              Komfort sinf harorati
            </span>
          </div>
        </div>

        {/* Shovqin tarixi grafigi + GSAP ekvalayzer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black text-slate-700 dark:text-slate-200">
                SoвЂnggi 8 ta shovqin oвЂlchovi (dB)
              </span>
              <Sticker tone="lavender" size="sm">REAL-TIME GRAFIK</Sticker>
            </div>
            <div className="h-24 flex items-end gap-2">
              {sensor.noiseHistory.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      val > 75 ? 'bg-rose-500' : 'bg-purple-500'
                    }`}
                    style={{ height: `${Math.min(100, Math.max(20, val))}%` }}
                  />
                  <span className="text-[9px] font-bold text-slate-400">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            ref={barsContainerRef}
            className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-700 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-purple-300">
                ESP32-MIC Akustik Spektr (GSAP)
              </span>
              <Sticker tone="cyan" size="sm">JONLI SPEKTR</Sticker>
            </div>
            <div className="h-20 flex items-end justify-center gap-2 py-2">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className="eq-bar w-2.5 h-14 bg-gradient-to-t from-purple-500 to-cyan-400 rounded-full origin-bottom"
                />
              ))}
            </div>
          </div>
        </div>

        {/* ESP32 Ovozli Signallar / Audio Monitor (Faqat vakolatli xodimlar uchun) */}
        {(canHearAllAudio || role === 'Ustoz') && (
          <div className="border-t-2 border-slate-100 dark:border-slate-800 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Radio size={18} className="text-rose-500" />
                  <h4 className="font-black text-sm sm:text-base text-slate-900 dark:text-white">
                    ESP32 Ovozli Signallar / Audio Monitor
                  </h4>
                  <Sticker tone="pink" size="sm">
                    {canHearAllAudio ? 'ZAVUCH В· DIREKTOR В· PSIXOLOG' : 'SINF OGOHLANTIRISHLARI'}
                  </Sticker>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Mikrofonlardan kelgan ovozli signallar transkripsiyasi va real audio ogohlantirish ijrosi
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {visibleAudioAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    alert.resolved
                      ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 opacity-75'
                      : alert.urgency === 'high'
                      ? 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-300 dark:border-rose-800'
                      : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800'
                  }`}
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <AlertTriangle
                        size={15}
                        className={alert.urgency === 'high' ? 'text-rose-600' : 'text-amber-600'}
                      />
                      <span className="font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                        {alert.location} вЂ” {alert.soundLevel}
                      </span>
                      <Sticker tone={alert.resolved ? 'mint' : alert.urgency === 'high' ? 'pink' : 'yellow'} size="sm">
                        {alert.status}
                      </Sticker>
                      <span className="text-[11px] text-slate-400 font-semibold">{alert.time}</span>
                    </div>

                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {alert.title}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-white/80 dark:bg-slate-900/70 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      {alert.transcript}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => playAudioStream(alert)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                        playingAlertId === alert.id
                          ? 'bg-rose-600 text-white animate-pulse'
                          : 'bg-purple-600 hover:bg-purple-700 text-white shadow-[2px_3px_0px_#4c1d95]'
                      }`}
                    >
                      <Play size={13} />
                      <span>
                        {playingAlertId === alert.id ? 'Ijro etilmoqda...' : 'Eshitish / Audio ogohlantirish'}
                      </span>
                    </button>

                    {!alert.resolved && (
                      <button
                        type="button"
                        onClick={() => resolveAudioAlert(alert.id)}
                        className="px-3 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center gap-1 border border-emerald-300"
                      >
                        <CheckCircle2 size={14} />
                        <span>Hal qilindi</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Panel>
    </motion.div>
  );
}

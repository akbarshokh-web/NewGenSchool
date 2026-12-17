import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Progress } from '@mantine/core';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import { HeartPulse, Mic, ShieldAlert, Lock, CheckCircle2, Send, Volume2 } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { speakUzbek } from '../../../utils/audioHelper.js';

export default function SafeHealthPanel() {
  const { sendAnonymousSOS, notify } = useApp();

  // 5-soniyalik Ovozdan Bio-Tashxis holati
  const [scanning, setScanning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [healthReport, setHealthReport] = useState(null);
  const intervalRef = useRef(null);

  // Anonim SOS formasi
  const [sosCategory, setSosCategory] = useState('Bulling va ruhiy bosim');
  const [sosLocation, setSosLocation] = useState('');
  const [sosMessage, setSosMessage] = useState('');
  const [sosSent, setSosSent] = useState(false);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startBioScan = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setHealthReport(null);
    setSecondsLeft(5);
    setScanning(true);
    notify('Mikrofon simulyatsiyasi boshlandi: 5 soniya gapiring...', 'info');

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setScanning(false);
          setHealthReport({
            energy: 88,
            fatigue: 'Past (18%)',
            throatRisk: 'Shamollash alomati yoвЂq',
            advice: 'Ovozingiz tiniq, nafas ritmi barqaror. Darslarda faol qatnashishingiz mumkin.'
          });
          speakUzbek('Ovozingiz tiniq, nafas ritmi barqaror. Darslarda faol qatnashishingiz mumkin.');
          notify('5 soniyalik Ovozdan Bio-Tashxis muvaffaqiyatli yakunlandi!', 'success');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSubmitSOS = (e) => {
    e.preventDefault();
    if (!sosMessage.trim()) {
      notify('Iltimos, vaziyat haqida qisqacha yozing', 'warning');
      return;
    }
    sendAnonymousSOS(sosCategory, sosLocation || 'Maktab hududi', sosMessage.trim());
    setSosMessage('');
    setSosLocation('');
    setSosSent(true);
    setTimeout(() => setSosSent(false), 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {/* 5 soniyalik ovozdan bio-tashxis */}
      <Panel
        title="5-soniyalik Ovozdan Bio-Tashxis"
        sub="Ovoz chastotasi orqali energiya, charchoq va shamollash xavfini aniqlash"
        sticker="SALOMATLIK AI"
        stickerTone="mint"
        stickerIcon="heart"
      >
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-950/30 dark:to-slate-900 border-2 border-emerald-200 dark:border-emerald-800 text-center space-y-3">
            <div
              className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center border-2 ${
                scanning
                  ? 'bg-rose-500 text-white border-rose-700 animate-pulse'
                  : 'bg-emerald-600 text-white border-emerald-800'
              }`}
            >
              {scanning ? <Mic size={30} /> : <HeartPulse size={30} />}
            </div>

            {scanning ? (
              <div className="space-y-2">
                <p className="text-lg font-black text-rose-600">
                  Tahlil ketmoqda: {secondsLeft} soniya...
                </p>
                <Progress value={((5 - secondsLeft) / 5) * 100} color="pink" size="lg" radius="xl" animated />
                <p className="text-xs text-slate-500 font-medium">
                  вЂњAssalomu alaykum, bugun kayfiyatim aвЂ™loвЂќ jumlasini ayting
                </p>
              </div>
            ) : (
              <div>
                <h4 className="font-black text-sm text-slate-900 dark:text-white">
                  Ovozli sogвЂliq tekshiruvi
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Atigi 5 soniyada charchoq va shamollash alomatlarini aniqlang
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={startBioScan}
              disabled={scanning}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#065f46]"
            >
              {scanning ? 'Ovoz yozib olinmoqda...' : 'Bio-tashxisni boshlash (5 soniya)'}
            </button>
          </div>

          {healthReport && (
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-300 dark:border-emerald-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-black text-sm text-slate-900 dark:text-white">
                  Tashxis natijasi
                </span>
                <Sticker tone="mint" icon="check" size="sm">SOGвЂLOM HOLAT</Sticker>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200">
                  <span className="text-[10px] text-slate-500 block">Energiya</span>
                  <span className="text-sm font-black text-emerald-700">{healthReport.energy}%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200">
                  <span className="text-[10px] text-slate-500 block">Charchoq</span>
                  <span className="text-xs font-black text-amber-800">{healthReport.fatigue}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200">
                  <span className="text-[10px] text-slate-500 block">Tomoq holati</span>
                  <span className="text-[11px] font-black text-cyan-800">Tiniq</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                {healthReport.advice}
              </p>
              <button
                type="button"
                onClick={() => speakUzbek(healthReport.advice)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100"
              >
                <Volume2 size={14} />
                <span>Natijani ovozda eshitish</span>
              </button>
            </div>
          )}
        </div>
      </Panel>

      {/* Anonim Anti-Bulling SOS */}
      <Panel
        title="Anonim Anti-Bulling SOS"
        sub="Bezorilik, bosim yoki xavfli vaziyat haqida Psixolog va Direktorga maxfiy xabar yuboring"
        sticker="100% MAXFIY"
        stickerTone="pink"
        stickerIcon="lock"
      >
        <form onSubmit={handleSubmitSOS} className="space-y-3.5">
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 font-bold flex items-center gap-2">
            <Lock size={15} className="shrink-0" />
            <span>Ismingiz va sinfingiz yozilmaydi вЂ” xabar toвЂgвЂridan-toвЂgвЂri Psixologga boradi.</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
              Murojaat turi
            </label>
            <select
              value={sosCategory}
              onChange={(e) => setSosCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700"
            >
              <option>Bulling va ruhiy bosim</option>
              <option>Jismoniy qoвЂrqitish yoki itarish</option>
              <option>Kiber-bulling (internetda masxara)</option>
              <option>Shoshilinch psixologik yordam</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
              Joy (qavat, koridor yoki sinf)
            </label>
            <input
              type="text"
              value={sosLocation}
              onChange={(e) => setSosLocation(e.target.value)}
              placeholder="Masalan: 2-qavat orqa yoвЂlak"
              className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
              Vaziyat tafsiloti
            </label>
            <textarea
              rows={3}
              value={sosMessage}
              onChange={(e) => setSosMessage(e.target.value)}
              placeholder="Nima boвЂlayotganini yozing..."
              required
              className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#9f1239] flex items-center justify-center gap-2"
          >
            <ShieldAlert size={16} />
            <span>Anonim SOS signalini yuborish</span>
            <Send size={14} />
          </button>

          {sosSent && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>SOS signali Psixolog va Super Admin ekraniga muvaffaqiyatli yetkazildi!</span>
            </div>
          )}
        </form>
      </Panel>
    </motion.div>
  );
}

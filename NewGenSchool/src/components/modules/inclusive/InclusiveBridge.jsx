import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { RingProgress } from '@mantine/core';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import {
  Camera,
  CameraOff,
  Hand,
  Volume2,
  ScanText,
  Activity,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { inclusiveSigns } from '../../../data/mockData.js';
import { speakUzbek } from '../../../utils/audioHelper.js';
import { useApp } from '../../../context/AppContext';

export default function InclusiveBridge() {
  const { notify } = useApp();
  const [cameraOn, setCameraOn] = useState(false);
  const [hasLiveStream, setHasLiveStream] = useState(false);
  const [activeMode, setActiveMode] = useState('surdo'); // surdo | ocr | posture
  const [recognizedText, setRecognizedText] = useState('Assalomu alaykum! Bugun darsga tayyorman.');
  const [ocrText, setOcrText] = useState(
    'Al-Xorazmiy: Ilmning boshi вЂ” kuzatish, oвЂrtasi вЂ” fikrlash, natijasi esa jamiyatga foyda keltirishdir.'
  );
  const [postureScore, setPostureScore] = useState(94);
  const [postureAngle, setPostureAngle] = useState(4);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraOn, hasLiveStream]);

  const toggleCamera = async () => {
    if (cameraOn) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setHasLiveStream(false);
      setCameraOn(false);
      notify('Kamera oвЂchirildi', 'info');
      return;
    }

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const media = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = media;
        setHasLiveStream(true);
        setCameraOn(true);
        notify('Jonli veb-kamera muvaffaqiyatli ulandi!', 'success');
      } else {
        throw new Error('MediaDevices mavjud emas');
      }
    } catch {
      setHasLiveStream(false);
      setCameraOn(true);
      notify('Kamera ruxsati yoвЂq вЂ” interaktiv AI kamera simulyatsiyasi yoqildi', 'info');
    }
  };

  const handleSignTranslate = (sign) => {
    setRecognizedText(sign.gesture);
    speakUzbek(sign.gesture);
    notify(`Surdo-tarjimon ovoz chiqardi: вЂњ${sign.gesture}вЂќ`, 'success');
  };

  const handleOCRScan = () => {
    const samples = [
      'Matematika darsligi 48-bet: ToвЂgвЂri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yigвЂindisiga teng.',
      'Fizika doskasi: F = m * a вЂ” Nyutonning ikkinchi qonuni, jism tezlanishi kuchga toвЂgвЂri proporsional.',
      'Biologiya: Fotosintez jarayonida yashil oвЂsimliklar karbonat angidridni yutib, kislorod ajratadi.'
    ];
    const picked = samples[Math.floor(Math.random() * samples.length)];
    setOcrText(picked);
    speakUzbek(picked);
    notify('OCR Kamera matnni skanerlab ovozda oвЂqib bermoqda', 'success');
  };

  const handlePostureCheck = () => {
    const nextScore = Math.random() > 0.35 ? 92 + Math.floor(Math.random() * 7) : 71 + Math.floor(Math.random() * 10);
    const nextAngle = nextScore >= 90 ? 3 + Math.floor(Math.random() * 4) : 14 + Math.floor(Math.random() * 7);
    setPostureScore(nextScore);
    setPostureAngle(nextAngle);
    if (nextScore < 85) {
      speakUzbek('Diqqat! Yelkangizni tik tuting, qomat egilishi aniqlandi.');
      notify('Ogohlantirish: Yelkangiz egilgan! Skolioz profilaktikasi uchun tik oвЂtiring.', 'warning');
    } else {
      notify(`Ajoyib! Qomat holatingiz ${nextScore}% meвЂ™yorda.`, 'success');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      <Panel
        title="Kamera & Inklyuziv KoвЂprik"
        sub="Surdo-tarjimon В· Ovozli Kamera (OCR) В· Qomat (Skolioz) nazorati"
        sticker="INKLYUZIV AI"
        stickerTone="cyan"
        stickerIcon="eye"
        action={cameraOn ? 'Kamerani oвЂchirish' : 'Kamerani yoqish'}
        onAction={toggleCamera}
        actionIcon={cameraOn ? CameraOff : Camera}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Kamera oynasi */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-slate-700 bg-slate-900 flex items-center justify-center shadow-[4px_5px_0px_#0f172a]">
              {cameraOn ? (
                hasLiveStream ? (
                  <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                ) : (
                  <div className="relative w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 flex flex-col items-center justify-center p-6 text-white">
                    {/* Cyberpunk-clean skanerlash to'ri */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#22d3ee18_1px,transparent_1px),linear-gradient(to_bottom,#22d3ee18_1px,transparent_1px)] bg-[size:28px_28px]" />
                    <div className="relative z-10 w-44 h-44 border-2 border-cyan-400/70 rounded-3xl flex flex-col items-center justify-center bg-cyan-500/10 backdrop-blur-sm">
                      {activeMode === 'surdo' && <Hand size={44} className="text-cyan-300 animate-pulse mb-2" />}
                      {activeMode === 'ocr' && <ScanText size={44} className="text-emerald-300 animate-pulse mb-2" />}
                      {activeMode === 'posture' && <Activity size={44} className="text-amber-300 animate-pulse mb-2" />}
                      <span className="text-xs font-black tracking-wider uppercase text-cyan-200">
                        AI VISION SIMULYATOR
                      </span>
                      <span className="text-[10px] text-slate-300 mt-1 text-center px-2">
                        {activeMode === 'surdo'
                          ? 'QoвЂl harakatlari 21 nuqtada kuzatilmoqda'
                          : activeMode === 'ocr'
                          ? 'Matn konturlari skanerlanmoqda'
                          : 'Umurtqa va yelka burchagi tahlil qilinmoqda'}
                      </span>
                    </div>
                  </div>
                )
              ) : (
                <div className="text-center p-6 text-slate-400 flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400">
                    <Camera size={32} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white">Kamera hozircha oвЂchiq</p>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs">
                      Jonli veb-kamera yoki AI Vision simulyatsiyasini boshlash uchun tugmani bosing
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleCamera}
                    className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black rounded-xl"
                  >
                    Kamerani ishga tushirish
                  </button>
                </div>
              )}

              {/* Ustki holat stikeri */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <Sticker tone={cameraOn ? (hasLiveStream ? 'mint' : 'cyan') : 'white'} size="sm">
                  {cameraOn ? (hasLiveStream ? 'JONLI KAMERA' : 'AI SIMULYATSIYA') : 'KUTISH REJIMI'}
                </Sticker>
              </div>
              {cameraOn && (
                <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md border border-white/15 rounded-xl p-2.5 text-xs text-white font-bold flex items-center justify-between gap-2">
                  <span className="truncate">
                    {activeMode === 'surdo'
                      ? `Tarjima: вЂњ${recognizedText}вЂќ`
                      : activeMode === 'ocr'
                      ? `OCR: вЂњ${ocrText.slice(0, 62)}...вЂќ`
                      : `Qomat burchagi: ${postureAngle} gradus В· Holat: ${postureScore}%`}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakUzbek(activeMode === 'ocr' ? ocrText : recognizedText)}
                    className="p-1.5 rounded-lg bg-cyan-500 text-slate-950 shrink-0"
                    title="Ovoz chiqarish"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* 3 ta Rejim tugmalari */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'surdo', label: 'Surdo-tarjimon', icon: Hand },
                { id: 'ocr', label: 'Ovozli Kamera (OCR)', icon: ScanText },
                { id: 'posture', label: 'Qomat nazorati', icon: Activity }
              ].map((m) => {
                const MIcon = m.icon;
                const active = activeMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMode(m.id)}
                    className={`p-3 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                      active
                        ? 'bg-purple-600 text-white border-purple-800 shadow-[2px_3px_0px_#4c1d95]'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-400'
                    }`}
                  >
                    <MIcon size={16} />
                    <span className="truncate">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* O'ng tomon: Tanlangan rejim boshqaruvi */}
          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            {activeMode === 'surdo' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm text-slate-900 dark:text-white">
                    Imo-ishoralarni ovozga aylantirish
                  </h4>
                  <Sticker tone="mint" size="sm">ELEVENLABS TTS</Sticker>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Eshitish va nutqida nuqsoni bor oвЂquvchilar uchun imo-ishoralarni darhol matn va oвЂzbekcha ovozga oвЂgiradi.
                </p>

                <div className="space-y-2">
                  {inclusiveSigns.map((sign) => (
                    <button
                      key={sign.id}
                      type="button"
                      onClick={() => handleSignTranslate(sign)}
                      className="w-full text-left p-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-purple-500 transition-all flex items-center justify-between gap-2"
                    >
                      <div>
                        <span className="text-xs font-black text-slate-900 dark:text-white block">
                          {sign.gesture}
                        </span>
                        <span className="text-[11px] text-slate-500">{sign.meaning}</span>
                      </div>
                      <span className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600 shrink-0">
                        <Volume2 size={15} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeMode === 'ocr' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm text-slate-900 dark:text-white">
                    Ovozli Kamera (Kitob & Doska OCR)
                  </h4>
                  <Sticker tone="lavender" size="sm">OCR + NUTQ</Sticker>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  KoвЂrish qobiliyati cheklangan oвЂquvchilar uchun kitob yoki doskadagi matnni oвЂqib eshittiradi.
                </p>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {ocrText}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleOCRScan}
                    className="flex-1 py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#4c1d95] flex items-center justify-center gap-2"
                  >
                    <ScanText size={16} />
                    <span>Yangi sahifani skanerlash</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakUzbek(ocrText)}
                    className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5"
                  >
                    <Volume2 size={15} />
                    <span>Qayta oвЂqish</span>
                  </button>
                </div>
              </div>
            )}

            {activeMode === 'posture' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm text-slate-900 dark:text-white">
                    Qomat (Skolioz) Nazorati
                  </h4>
                  <Sticker tone={postureScore >= 85 ? 'mint' : 'pink'} size="sm">
                    {postureScore >= 85 ? 'MEвЂ™YORDA' : 'OGOHLANTIRISH'}
                  </Sticker>
                </div>

                <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <RingProgress
                    size={96}
                    thickness={10}
                    roundCaps
                    sections={[{ value: postureScore, color: postureScore >= 85 ? 'teal' : 'pink' }]}
                    label={
                      <span className="block text-center text-sm font-black text-slate-900 dark:text-white">
                        {postureScore}%
                      </span>
                    }
                  />
                  <div>
                    <p className="text-xs font-black text-slate-900 dark:text-white">
                      Umurtqa ogвЂish burchagi: {postureAngle}В°
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      {postureScore >= 85
                        ? 'OвЂtirish holati ergonomik talablarga mos.'
                        : 'Yelka oldinga egilgan! Parta balandligini moslang.'}
                    </p>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                  postureScore >= 85
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}>
                  {postureScore >= 85 ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                  <span>
                    {postureScore >= 85
                      ? 'Skolioz xavfi aniqlanmadi. Ota-ona paneliga ijobiy hisobot yuborildi.'
                      : 'Qomat buzilishi qayd etildi вЂ” ogohlantirish ovozda berildi.'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlePostureCheck}
                  className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#4c1d95]"
                >
                  Qomatni hozir tekshirish
                </button>
              </div>
            )}
          </div>
        </div>
      </Panel>
    </motion.div>
  );
}

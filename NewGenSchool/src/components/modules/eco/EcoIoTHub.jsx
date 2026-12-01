import { useState } from 'react';
import { motion } from 'motion/react';
import { Progress } from '@mantine/core';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import AnimatedCounter from '../../common/AnimatedCounter';
import LottieBadge from '../../common/LottieBadge';
import { ecoPulseAnimation } from '../../../data/lottieAnimations.js';
import { Leaf, Recycle, Trophy, Sparkles, TreePine, PlusCircle } from 'lucide-react';
import { wasteCategories } from '../../../data/mockData.js';
import { useApp } from '../../../context/AppContext';

export default function EcoIoTHub() {
  const { role, ecoRanking, treeProgress, handleWasteRecycle, addClassEcoPoints } = useApp();
  const [selectedWaste, setSelectedWaste] = useState('Plastik idish va qoplar');
  const wasteKeys = Object.keys(wasteCategories);
  const currentWaste = wasteCategories[selectedWaste];
  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Chap: Shazam-Chiqindi + Hissiyotli Sinf Daraxti */}
      <div className="lg:col-span-6 space-y-6">
        <Panel
          title="Shazam-Chiqindi Skaneri"
          sub="Chiqindi turini aniqlang, parchalanish muddatini biling va EduCoin yuting"
          sticker="+ECO COIN"
          stickerTone="mint"
          stickerIcon="leaf"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {wasteKeys.map((key) => {
                const info = wasteCategories[key];
                const active = selectedWaste === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedWaste(key)}
                    className={`text-left p-3 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 shadow-[2px_3px_0px_#059669]'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-300'
                    }`}
                  >
                    <span className="truncate">{key}</span>
                    <Sticker tone={info.tone} size="sm">+{info.rewardEC} EC</Sticker>
                  </button>
                );
              })}
            </div>

            {currentWaste && (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/70 dark:from-emerald-950/40 dark:to-slate-900 border-2 border-emerald-200 dark:border-emerald-800 space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Recycle size={18} className="text-emerald-600" />
                    <span className="text-sm font-black text-slate-900 dark:text-white">
                      {selectedWaste}
                    </span>
                  </div>
                  <Sticker tone={currentWaste.tone} size="sm">
                    {currentWaste.boxColor}
                  </Sticker>
                </div>

                <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                  Yer ostida chirish muddati: <span className="underline">{currentWaste.decayTime}</span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {currentWaste.ecoTip}
                </p>

                <button
                  type="button"
                  onClick={() => handleWasteRecycle(selectedWaste)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#065f46] flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Sparkles size={15} />
                  <span>ToвЂgвЂri qutiga tashladim (+{currentWaste.rewardEC} EduCoin)</span>
                </button>
              </div>
            )}
          </div>
        </Panel>

        {/* Hissiyotli Sinf Daraxti */}
        <Panel
          title="Hissiyotli Sinf Daraxti (9-A sinf)"
          sub="100% ga yetganda maktab hovlisiga real koвЂchat ekiladi"
          sticker={treeProgress >= 100 ? 'MAQSAD BAJARILDI' : `${treeProgress}% OвЂSDI`}
          stickerTone={treeProgress >= 100 ? 'yellow' : 'mint'}
        >
          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* SVG Jonli O'sadigan Daraxt */}
            <div className="relative w-40 h-44 rounded-2xl bg-gradient-to-b from-sky-50 to-emerald-50 dark:from-slate-800 dark:to-emerald-950/30 border-2 border-emerald-200 dark:border-emerald-800 flex items-center justify-center overflow-hidden shrink-0">
              <div className="absolute top-2 right-2">
                <LottieBadge animationData={ecoPulseAnimation} size={32} />
              </div>
              <svg viewBox="0 0 120 130" className="w-32 h-36">
                <ellipse cx="60" cy="118" rx="45" ry="8" fill="#86efac" />
                <rect x="54" y="68" width="12" height="48" rx="4" fill="#92400e" />
                <circle
                  cx="60"
                  cy="54"
                  r={18 + (treeProgress / 100) * 18}
                  fill="#22c55e"
                  opacity="0.9"
                />
                <circle
                  cx="42"
                  cy="62"
                  r={12 + (treeProgress / 100) * 10}
                  fill="#16a34a"
                  opacity="0.9"
                />
                <circle
                  cx="78"
                  cy="62"
                  r={12 + (treeProgress / 100) * 10}
                  fill="#15803d"
                  opacity="0.9"
                />
                {treeProgress >= 80 && (
                  <>
                    <circle cx="48" cy="48" r="4" fill="#fde047" />
                    <circle cx="72" cy="52" r="4" fill="#fde047" />
                    <circle cx="60" cy="36" r="4" fill="#f472b6" />
                  </>
                )}
              </svg>
            </div>

            <div className="flex-1 w-full space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-500 block">Sinf daraxti rivoji</span>
                  <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                    <AnimatedCounter value={treeProgress} suffix="%" />
                  </span>
                </div>
                <TreePine size={28} className="text-emerald-600" />
              </div>

              <Progress value={treeProgress} color="teal" size="lg" radius="xl" animated />

              <p className="text-xs text-slate-500 font-medium">
                {treeProgress >= 100
                  ? 'Tabriklaymiz! 9-A sinf real koвЂchat ekish sertifikatini qoвЂlga kiritdi!'
                  : `Real koвЂchat ekish maqsadigacha yana ${100 - treeProgress}% eco-faollik qoldi.`}
              </p>

              <button
                type="button"
                onClick={() => addClassEcoPoints('9-A sinf', 25)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-100 dark:bg-emerald-950/60 hover:bg-emerald-200 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold rounded-xl border border-emerald-300 dark:border-emerald-700"
              >
                <Leaf size={14} />
                <span>Sinf daraxtini sugвЂorish (+3%)</span>
              </button>
            </div>
          </div>
        </Panel>
      </div>

      {/* O'ng: Sinflararo Eco-Ranking */}
      <div className="lg:col-span-6">
        <Panel
          title="Sinflararo Eco-Ranking"
          sub="Maktab boвЂyicha chiqindi saralash va yashil tashabbuslar reytingi"
          sticker="TOP SINFLAR"
          stickerTone="yellow"
          stickerIcon="award"
        >
          <div className="space-y-3.5">
            {ecoRanking.map((item, idx) => (
              <div
                key={item.grade}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  idx === 0
                    ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800 shadow-[3px_4px_0px_#d97706]'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center ${
                        idx === 0
                          ? 'bg-amber-400 text-amber-950'
                          : idx === 1
                          ? 'bg-slate-300 text-slate-900'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      #{item.rank}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm text-slate-900 dark:text-white">
                          {item.grade}
                        </span>
                        {idx === 0 && (
                          <Sticker tone="yellow" icon="crown" size="sm">
                            LIDER
                          </Sticker>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {item.wasteKg} kg qayta ishlandi В· Seriya: {item.streak}
                      </span>
                    </div>
                  </div>

                  <div className="text-right flex items-center gap-2">
                    <div>
                      <span className="font-black text-sm text-purple-700 dark:text-purple-300 block">
                        <AnimatedCounter value={item.points} suffix=" ball" />
                      </span>
                      <span className="text-[10px] text-emerald-600 font-bold">
                        Daraxt: {item.treeProgress}%
                      </span>
                    </div>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => addClassEcoPoints(item.grade, 25)}
                        className="p-1.5 rounded-lg bg-purple-100 text-purple-700 hover:bg-purple-200"
                        title="+25 Eco ball berish"
                      >
                        <PlusCircle size={16} />
                      </button>
                    )}
                  </div>
                </div>

                <Progress
                  value={Math.min(100, Math.round((item.points / 1600) * 100))}
                  color={idx === 0 ? 'yellow' : idx === 1 ? 'teal' : 'violet'}
                  size="md"
                  radius="xl"
                />
              </div>
            ))}
          </div>

          <div className="mt-5 p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 flex items-center gap-3 text-xs text-purple-900 dark:text-purple-200 font-medium">
            <Trophy size={18} className="text-amber-500 shrink-0" />
            <span>
              Oy yakunida 1-oвЂrinni egallagan sinfga <b>+500 EduCoin</b> va Eko-sayohat yoвЂllanmasi taqdim etiladi.
            </span>
          </div>
        </Panel>
      </div>
    </motion.div>
  );
}

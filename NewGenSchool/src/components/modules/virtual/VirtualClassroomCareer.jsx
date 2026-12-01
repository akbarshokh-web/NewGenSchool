import { useState } from 'react';
import { motion } from 'motion/react';
import { Progress } from '@mantine/core';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import {
  Boxes,
  Compass,
  CheckCircle2,
  Monitor,
  Bot,
  TreePine,
  Cpu,
  Glasses,
  Armchair
} from 'lucide-react';
import { classroomDecorations, careerPaths } from '../../../data/mockData.js';
import { useApp } from '../../../context/AppContext';

export default function VirtualClassroomCareer() {
  const {
    coins,
    unlockedDecorations,
    activeDecorations,
    purchaseDecoration,
    toggleDecorationInRoom
  } = useApp();

  // Kasb skauti uchun interaktiv qiziqish darajalari
  const [interests, setInterests] = useState({
    mathCode: 90,
    bioHealth: 72,
    ecoPhysics: 80,
    artDesign: 68
  });

  const computedCareers = careerPaths
    .map((c) => {
      let score = c.matchScore;
      if (c.id === 'ai') score = Math.round((interests.mathCode * 0.85) + 14);
      if (c.id === 'bio') score = Math.round((interests.bioHealth * 0.85) + 18);
      if (c.id === 'eco') score = Math.round((interests.ecoPhysics * 0.82) + 17);
      if (c.id === 'design') score = Math.round((interests.artDesign * 0.85) + 15);
      return { ...c, liveScore: Math.min(99, Math.max(45, score)) };
    })
    .sort((a, b) => b.liveScore - a.liveScore);

  const hasItem = (slot) => {
    const found = classroomDecorations.find((d) => d.slot === slot);
    return found && activeDecorations.includes(found.name);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      {/* 1. Virtual Sinf Xonasini Jihozlash */}
      <Panel
        title="Virtual Sinf Xonasi (9-A STEM Lab)"
        sub={`EduCoin hisobingiz: ${coins} EC В· Sotib olingan jihozlar xonada jonli koвЂrinadi`}
        sticker={`${unlockedDecorations.length} / ${classroomDecorations.length} JIHOZ`}
        stickerTone="lavender"
        stickerIcon="sparkles"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Vizual Virtual Xona Sahnasi */}
          <div className="lg:col-span-6 p-5 rounded-3xl bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 border-2 border-purple-500/40 text-white relative overflow-hidden min-h-[290px] flex flex-col justify-between">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#a855f714_1px,transparent_1px),linear-gradient(to_bottom,#a855f714_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="relative z-10 flex items-center justify-between">
              <Sticker tone="cyan" size="sm">9-A VIRTUAL SINF</Sticker>
              <span className="text-[11px] text-purple-200 font-bold">
                Faol jihozlar: {activeDecorations.length} ta
              </span>
            </div>

            {/* Xona ichidagi interaktiv obyektlar */}
            <div className="relative z-10 grid grid-cols-3 gap-3 my-4">
              <div className={`p-3 rounded-2xl border text-center transition-all ${hasItem('board') ? 'bg-purple-600/30 border-purple-400' : 'bg-white/5 border-white/10 opacity-35'}`}>
                <Monitor size={26} className="mx-auto text-cyan-300 mb-1" />
                <span className="text-[10px] font-bold block">Kvant Doska</span>
              </div>
              <div className={`p-3 rounded-2xl border text-center transition-all ${hasItem('robot') ? 'bg-amber-500/25 border-amber-400' : 'bg-white/5 border-white/10 opacity-35'}`}>
                <Bot size={26} className="mx-auto text-amber-300 mb-1" />
                <span className="text-[10px] font-bold block">AI Robot</span>
              </div>
              <div className={`p-3 rounded-2xl border text-center transition-all ${hasItem('plant') ? 'bg-emerald-500/25 border-emerald-400' : 'bg-white/5 border-white/10 opacity-35'}`}>
                <TreePine size={26} className="mx-auto text-emerald-300 mb-1" />
                <span className="text-[10px] font-bold block">Fikus Daraxt</span>
              </div>
              <div className={`p-3 rounded-2xl border text-center transition-all ${hasItem('desk') ? 'bg-indigo-500/25 border-indigo-400' : 'bg-white/5 border-white/10 opacity-35'}`}>
                <Armchair size={26} className="mx-auto text-indigo-300 mb-1" />
                <span className="text-[10px] font-bold block">Smart Parta</span>
              </div>
              <div className={`p-3 rounded-2xl border text-center transition-all ${hasItem('vr') ? 'bg-pink-500/25 border-pink-400' : 'bg-white/5 border-white/10 opacity-35'}`}>
                <Glasses size={26} className="mx-auto text-pink-300 mb-1" />
                <span className="text-[10px] font-bold block">VR Stansiya</span>
              </div>
              <div className={`p-3 rounded-2xl border text-center transition-all ${hasItem('iot') ? 'bg-teal-500/25 border-teal-400' : 'bg-white/5 border-white/10 opacity-35'}`}>
                <Cpu size={26} className="mx-auto text-teal-300 mb-1" />
                <span className="text-[10px] font-bold block">IoT Stansiya</span>
              </div>
            </div>

            <p className="relative z-10 text-[11px] text-slate-300 font-medium">
              Sotib olingan jihozlar ustiga bosib xonada yoqish yoki yashirish mumkin.
            </p>
          </div>

          {/* Jihozlar do'koni */}
          <div className="lg:col-span-6 space-y-2.5">
            {classroomDecorations.map((dec) => {
              const unlocked = unlockedDecorations.includes(dec.name);
              const active = activeDecorations.includes(dec.name);
              return (
                <div
                  key={dec.id}
                  className="p-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Boxes size={15} className="text-purple-600" />
                      <span className="font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                        {dec.name}
                      </span>
                      <Sticker tone="mint" size="sm">{dec.boost}</Sticker>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Toifa: {dec.category} В· Narxi: {dec.priceEC} EC
                    </span>
                  </div>

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => toggleDecorationInRoom(dec.name)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1 border ${
                        active
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-slate-200 text-slate-700 border-slate-300'
                      }`}
                    >
                      <CheckCircle2 size={14} />
                      <span>{active ? 'OвЂrnatilgan' : 'Yoqish'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => purchaseDecoration(dec)}
                      className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_2px_0px_#4c1d95]"
                    >
                      Olish В· {dec.priceEC} EC
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Panel>

      {/* 2. Kasb Skauti (Career Scout) */}
      <Panel
        title="Kasb Skauti вЂ” Kelajak YoвЂnalishi Tahlili"
        sub="Qiziqishlaringizni belgilang va AI sizga eng mos zamonaviy kasbni hisoblab beradi"
        sticker="KARERA AI"
        stickerTone="cyan"
        stickerIcon="target"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <h4 className="font-black text-xs uppercase text-slate-500 flex items-center gap-2">
              <Compass size={15} className="text-purple-600" />
              <span>Qiziqishlaringizni sozlang</span>
            </h4>
            {[
              { key: 'mathCode', label: 'Matematika, Mantiq va Dasturlash' },
              { key: 'bioHealth', label: 'Biologiya, Kimyo va Tibbiyot' },
              { key: 'ecoPhysics', label: 'Fizika, Ekologiya va Muhandislik' },
              { key: 'artDesign', label: 'Dizayn, 3D Chizmachilik va SanвЂ™at' }
            ].map((item) => (
              <div key={item.key} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700 dark:text-slate-200">{item.label}</span>
                  <span className="text-purple-600 font-black">{interests[item.key]}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={interests[item.key]}
                  onChange={(e) =>
                    setInterests((prev) => ({ ...prev, [item.key]: Number(e.target.value) }))
                  }
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-3">
            {computedCareers.map((career, idx) => (
              <div
                key={career.id}
                className={`p-4 rounded-2xl border-2 ${
                  idx === 0
                    ? 'bg-purple-50/70 dark:bg-purple-950/30 border-purple-400 shadow-[3px_4px_0px_#9333ea]'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <h5 className="font-black text-sm text-slate-900 dark:text-white">
                      {career.field}
                    </h5>
                    {idx === 0 && <Sticker tone="yellow" size="sm">ENG MOS KASB</Sticker>}
                  </div>
                  <Sticker tone={career.tone} size="sm">{career.liveScore}% MOSLIK</Sticker>
                </div>

                <Progress value={career.liveScore} color="violet" size="sm" radius="xl" className="mb-2" />

                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mb-2">
                  {career.futureOutlook}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {career.recommendedSubjects.map((sub) => (
                    <span
                      key={sub}
                      className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      Fan: {sub}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </motion.div>
  );
}

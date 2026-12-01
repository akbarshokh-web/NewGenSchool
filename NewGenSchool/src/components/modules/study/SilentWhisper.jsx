import Sticker from '../../common/Sticker';
import { VolumeX, HelpCircle, FastForward, Repeat, ShieldCheck, RotateCcw } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export default function SilentWhisper() {
  const { role, whispers, sendSilentWhisper, clearWhispers } = useApp();

  const isTeacherOrAdmin = ['Ustoz', 'Direktor', 'Zavuch'].includes(role);

  const signalTypes = [
    {
      title: "Mavzuni tushunmadim",
      desc: "Ustozga umumiy mavzuni qayta soddaroq tushuntirish kerakligini bildiradi",
      icon: HelpCircle,
      tone: "pink",
      type: "Mavzuni tushunmadim"
    },
    {
      title: "Sekinroq tushuntiring",
      desc: "Ustoz nutq tezligini pasaytirib, pauzalar bilan gapirishini soвЂrash",
      icon: FastForward,
      tone: "yellow",
      type: "Sekinroq tushuntiring"
    },
    {
      title: "Boshqa hayotiy misol keltiring",
      desc: "Quruq formuladan koвЂra koвЂproq amaliy misol kerak boвЂlganda",
      icon: Repeat,
      tone: "cyan",
      type: "Qayta misol keltiring"
    }
  ];

  const totalWhispers = whispers.reduce((sum, item) => sum + (item.count || 0), 0);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/40 dark:to-slate-900 border-2 border-purple-200 dark:border-purple-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-md shrink-0">
            <VolumeX size={24} className="stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Tovushsiz Shivir (Silent Whisper)
              </h3>
              <Sticker tone="lavender" icon="shield" size="sm">
                100% ANONIM
              </Sticker>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              OвЂquvchilar dars vaqtida tortinmasdan ustozga anonim yordam signallari yuboradilar.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div className="bg-white dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-purple-200 dark:border-purple-800 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Jami faol:</span>
            <span className="text-sm font-black text-purple-700 dark:text-purple-300">
              {totalWhispers} ta
            </span>
          </div>
          {isTeacherOrAdmin && (
            <button
              type="button"
              onClick={clearWhispers}
              className="px-3 py-2 bg-white dark:bg-slate-800 hover:bg-purple-50 text-xs font-extrabold text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-xl flex items-center gap-1.5"
            >
              <RotateCcw size={14} />
              <span>Yangi dars</span>
            </button>
          )}
        </div>
      </div>

      {!isTeacherOrAdmin && (
        <div>
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Anonim signal yuborish (1-klikda ustoz ekraniga tushadi)
            </h4>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck size={14} /> Shaxsingiz toвЂliq himoyalangan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {signalTypes.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => sendSilentWhisper(item.type)}
                  className="text-left bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-purple-500 rounded-2xl p-4 shadow-[3px_4px_0px_#0f172a] hover:shadow-[5px_6px_0px_#9333ea] transition-all hover:-translate-y-1 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                      <Icon size={20} className="stroke-[2.2]" />
                    </div>
                    <Sticker tone={item.tone} size="sm">
                      ANONIM
                    </Sticker>
                  </div>

                  <h5 className="font-black text-sm text-slate-900 dark:text-white mb-1">
                    {item.title}
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-[3px_4px_0px_#0f172a]">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h4 className="font-black text-sm text-slate-900 dark:text-white">
              Ustoz ekranidagi jonli oqim (9-A sinf)
            </h4>
            <p className="text-xs text-slate-500 font-medium">
              OвЂquvchilar soni koвЂpaygan sari dars tezligini moslashtiring
            </p>
          </div>
          <Sticker tone="lavender" icon="radio" size="sm">
            JONLI QABUL
          </Sticker>
        </div>

        <div className="space-y-2.5">
          {whispers.map((w) => (
            <div
              key={w.id}
              className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-black flex items-center justify-center text-xs">
                  {w.count}x
                </div>
                <div>
                  <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {w.type}
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {w.subject} В· Oxirgi signal: {w.time}
                  </span>
                </div>
              </div>

              <Sticker tone={w.count >= 5 ? 'pink' : w.count > 0 ? 'yellow' : 'mint'} size="sm">
                {w.count >= 5 ? 'MUHIM EвЂ™TIBOR' : w.count > 0 ? 'FAOL' : 'TINCH'}
              </Sticker>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

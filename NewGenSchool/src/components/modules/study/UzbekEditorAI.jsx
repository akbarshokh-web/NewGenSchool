import { useState } from 'react';
import Sticker from '../../common/Sticker';
import { FileEdit, Sparkles, CheckCircle2, AlertTriangle, RotateCcw, WifiOff } from 'lucide-react';
import { uzbekSpellingRules } from '../../../data/mockData.js';
import { repairMojibake } from '../../../utils/uzbekText.js';
import { useApp } from '../../../context/AppContext';

export default function UzbekEditorAI() {
  const { notify } = useApp();
  const [text, setText] = useState(
    "Salom! Bugun maktabimizda yangi kitoblar va texnologiyalardan foydalanishni o‘rganish uchun yig‘ildik. Bu juda foydali bo‘ldi. Rahmat!"
  );
  const [analysis, setAnalysis] = useState(null);

  const analyzeText = () => {
    if (!text.trim()) {
      notify("Tekshirish uchun matn kiriting", 'warning');
      return;
    }

    const foundIssues = [];
    let correctedText = repairMojibake(text);

    uzbekSpellingRules.forEach((item) => {
      if (item.wrong === item.right) return;
      const regex = new RegExp(`\\b${item.wrong}\\b`, 'gi');
      if (regex.test(correctedText)) {
        foundIssues.push(item);
        correctedText = correctedText.replace(regex, (match) => {
          const isCapital = match[0] === match[0].toUpperCase();
          return isCapital
            ? item.right.charAt(0).toUpperCase() + item.right.slice(1)
            : item.right;
        });
      }
    });

    // Qo‘shimcha tutuq belgisi tushib qolgan so‘zlarni tiklash.
    const extraPairs = [
      { wrong: 'oquvchilar', right: 'o‘quvchilar', rule: "‘O‘’ harfi to‘liq yozilishi kerak." },
      { wrong: 'yigildi', right: 'yig‘ildi', rule: "‘G‘’ harfi to‘liq yozilishi kerak." }
    ];
    extraPairs.forEach((item) => {
      const regex = new RegExp(`\\b${item.wrong}\\b`, 'gi');
      if (regex.test(correctedText)) {
        foundIssues.push(item);
        correctedText = correctedText.replace(regex, item.right);
      }
    });
    correctedText = repairMojibake(correctedText);

    setAnalysis({
      issues: foundIssues,
      correctedText,
      score: Math.max(45, 100 - foundIssues.length * 8)
    });

    notify(
      foundIssues.length > 0
        ? `Oflayn AI Muharrir ${foundIssues.length} ta imlo xatosini aniqladi`
        : "Matningiz imlo jihatidan toza!",
      foundIssues.length > 0 ? 'info' : 'success'
    );
  };

  const applyCorrection = () => {
    if (!analysis) return;
    setText(analysis.correctedText);
    setAnalysis({ ...analysis, issues: [], score: 100 });
    notify("Barcha xatolar bir klikda toвЂgвЂrilandi!", 'success');
  };

  return (
    <div className="space-y-4">
      <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <FileEdit size={20} className="stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-black text-sm text-slate-900 dark:text-white">
                OвЂzbekcha AI Muharrir
              </h4>
              <Sticker tone="mint" icon="zap" size="sm">
                OFLAYN REJIM FAOL
              </Sticker>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
              Internet ulanmagan paytda ham imlo va uslub xatolarini tuzatishga yordam beradi.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
          <WifiOff size={14} />
          <span>Lokal Model v2.4</span>
        </span>
      </div>

      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-[3px_4px_0px_#0f172a]">
        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Insho, referat yoki xabar matnini kiriting
        </label>
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-3.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-emerald-600 focus:outline-none text-slate-900 dark:text-slate-100 font-medium leading-relaxed"
          placeholder="OвЂzbek tilidagi matnni shu yerga yozing..."
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={analyzeText}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#065f46] flex items-center gap-1.5 transition-all"
            >
              <Sparkles size={15} />
              <span>Imlo va uslubni tekshirish</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setText('');
                setAnalysis(null);
              }}
              className="px-3 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-1.5"
            >
              <RotateCcw size={14} />
              <span>Tozalash</span>
            </button>
          </div>

          {analysis && (
            <Sticker tone={analysis.issues.length === 0 ? 'mint' : 'yellow'} size="md">
              SAVODXONLIK: {analysis.score}%
            </Sticker>
          )}
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Aniqlangan xatolar va tushuntirishlar */}
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h5 className="text-xs font-black uppercase text-slate-700 dark:text-slate-200">
                Aniqlangan imlo xatolari ({analysis.issues.length} ta)
              </h5>
              <Sticker tone={analysis.issues.length ? 'pink' : 'mint'} size="sm">
                {analysis.issues.length ? 'TUZATISH KERAK' : 'TOZA MATN'}
              </Sticker>
            </div>

            {analysis.issues.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 size={18} />
                <span>Matnda imlo xatosi topilmadi. Adabiy meвЂ™yorga toвЂliq mos!</span>
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {analysis.issues.map((issue, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 text-xs"
                  >
                    <div className="flex items-center gap-2 font-black mb-1">
                      <AlertTriangle size={14} className="text-rose-500 shrink-0" />
                      <span className="line-through text-rose-600">{issue.wrong}</span>
                      <span className="text-slate-400">в†’</span>
                      <span className="text-emerald-700 dark:text-emerald-400">{issue.right}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                      {issue.rule}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tuzatilgan variant */}
          <div className="bg-white dark:bg-slate-900 border-2 border-emerald-300 dark:border-emerald-800 rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 mb-3">
                <h5 className="text-xs font-black uppercase text-emerald-700 dark:text-emerald-300">
                  Tavsiya etilgan adabiy matn
                </h5>
                <Sticker tone="mint" size="sm">AI TAHRIR</Sticker>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-medium leading-relaxed bg-slate-50 dark:bg-slate-800/70 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
                {analysis.correctedText}
              </p>
            </div>

            {analysis.issues.length > 0 && (
              <button
                type="button"
                onClick={applyCorrection}
                className="mt-4 w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-[2px_3px_0px_#065f46] flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 size={15} />
                <span>Barchasini avtomatik tuzatish</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

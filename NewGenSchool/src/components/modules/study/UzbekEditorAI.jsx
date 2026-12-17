import { useState } from 'react';
import { CheckCircle2, FileEdit, LoaderCircle, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import Sticker from '../../common/Sticker';
import { useApp } from '../../../context/AppContext';
import { StudyAIAPI } from '../../../api/api.js';
import { speakUzbek } from '../../../utils/audioHelper.js';

export default function UzbekEditorAI() {
  const { notify } = useApp();
  const [text, setText] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [loading, setLoading] = useState(false);

  const analyzeText = async () => {
    if (!text.trim()) return notify('Tekshirish uchun matn kiriting.', 'warning');
    setLoading(true);
    setCorrectedText('');
    try {
      const result = await StudyAIAPI.editUzbekText(text);
      if (!result?.correctedText) throw new Error('Gemini tahrirlangan matn qaytarmadi.');
      setCorrectedText(result.correctedText);
      notify('Gemini matnni tahrirladi. Natijani o‘zingiz tekshirib chiqing.', 'success');
    } catch (error) { notify(error.message || 'Gemini xizmatiga ulanib bo‘lmadi.', 'error'); }
    finally { setLoading(false); }
  };

  return <div className="space-y-4">
    <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
      <div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-600 p-2.5 text-white"><FileEdit size={20} /></span><div><h3 className="text-sm font-black">O‘zbek tili muharriri · Gemini</h3><p className="text-xs text-slate-600 dark:text-slate-300">Matn backend orqali Gemini API ga yuboriladi.</p></div></div>
      <Sticker tone="mint" size="sm">GEMINI API</Sticker>
    </div>
    <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <label className="mb-2 block text-xs font-extrabold text-slate-500">Tahrir qilinadigan matn</label>
      <textarea rows={6} maxLength={8000} value={text} onChange={(event) => setText(event.target.value)} placeholder="Matningizni shu yerga kiriting…" className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800" />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={loading || !text.trim()} onClick={analyzeText} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white disabled:opacity-50">{loading ? <LoaderCircle size={15} className="animate-spin" /> : <Sparkles size={15} />} Gemini bilan tahrirlash</button>
        <button type="button" onClick={() => { setText(''); setCorrectedText(''); }} className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold dark:bg-slate-800"><RotateCcw size={14} /> Tozalash</button>
      </div>
    </div>
    {correctedText && <div className="rounded-2xl border-2 border-emerald-300 bg-white p-4 dark:border-emerald-800 dark:bg-slate-900"><div className="mb-3 flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-600" /><h4 className="text-sm font-black">Gemini taklif qilgan matn</h4></div><p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">{correctedText}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={() => setText(correctedText)} className="rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-extrabold text-white">Tahrirni matnga qo‘llash</button><button type="button" onClick={() => speakUzbek(correctedText)} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white"><Volume2 size={15} /><span>Ovozda eshitish</span></button></div></div>}
  </div>;
}

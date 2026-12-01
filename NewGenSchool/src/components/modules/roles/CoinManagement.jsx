import { useMemo, useState } from 'react';
import { ArrowDownToLine, Coins, Minus, Plus, Search } from 'lucide-react';
import Panel from '../../common/Panel';
import Sticker from '../../common/Sticker';
import { useApp } from '../../../context/AppContext';

export default function CoinManagement() {
  const { role, coinAccounts, adjustStudentCoins } = useApp();
  const [studentId, setStudentId] = useState(coinAccounts[0]?.id || '');
  const [amount, setAmount] = useState('25');
  const [reason, setReason] = useState('Darsdagi faol ishtirok');
  const [search, setSearch] = useState('');
  const [direction, setDirection] = useState('add');
  const selectedStudent = coinAccounts.find((student) => student.id === studentId);
  const filteredAccounts = useMemo(() => coinAccounts.filter((student) =>
    `${student.name} ${student.grade}`.toLocaleLowerCase('uz-UZ').includes(search.toLocaleLowerCase('uz-UZ'))
  ), [coinAccounts, search]);
  const totalCoins = coinAccounts.reduce((sum, student) => sum + student.balance, 0);

  const exportBalances = () => {
    const rows = [
      ['O‘quvchi', 'Sinf', 'EduCoin balansi'],
      ...coinAccounts.map((student) => [student.name, student.grade, student.balance])
    ];
    const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(';')).join('\n')}`;
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'newgen-edukoin-balanslari.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const submitAdjustment = (event) => {
    event.preventDefault();
    if (adjustStudentCoins(studentId, direction, amount, reason)) setAmount('25');
  };

  return (
    <div className="space-y-6">
      <Panel
        title="EduCoin hamyonlari"
        sub="Maktab jamoasi mukofot berishi yoki xato/kelishilgan sarfni qaytarib olishi mumkin. Har bir amal audit va tranzaksiya tarixiga yoziladi."
        sticker="XODIMLAR UCHUN"
        stickerTone="yellow"
        stickerIcon="zap"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-purple-200 bg-purple-50 p-4 dark:border-purple-900 dark:bg-purple-950/30">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-white p-2.5 text-purple-700 shadow-sm dark:bg-slate-900"><Coins size={20} /></span>
            <div>
              <p className="text-xs font-bold text-slate-500">9-A sinf demo hamyonlari jami</p>
              <p className="text-xl font-black text-slate-900 dark:text-white">{totalCoins.toLocaleString('uz-UZ')} EC</p>
            </div>
          </div>
          <Sticker tone="lavender" size="sm">{role.toLocaleUpperCase('uz-UZ')} AMALI</Sticker>
        </div>

        <form onSubmit={submitAdjustment} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50 sm:grid-cols-2 lg:grid-cols-5">
          <label className="space-y-1 text-xs font-bold text-slate-600 dark:text-slate-300">
            O‘quvchi
            <select value={studentId} onChange={(event) => setStudentId(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
              {coinAccounts.map((student) => <option key={student.id} value={student.id}>{student.name} · {student.grade}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-600 dark:text-slate-300">
            Amal
            <select value={direction} onChange={(event) => setDirection(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
              <option value="add">EduCoin qo‘shish</option>
              <option value="subtract">EduCoin ayirish</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-600 dark:text-slate-300">
            Miqdor (1–10 000)
            <input type="number" min="1" max="10000" step="1" required value={amount} onChange={(event) => setAmount(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white" />
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-600 dark:text-slate-300 lg:col-span-1">
            Sabab
            <input maxLength="80" value={reason} onChange={(event) => setReason(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white" placeholder="Masalan, tanlov g‘olibi" />
          </label>
          <button type="submit" className={`mt-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 ${direction === 'add' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'}`}>
            {direction === 'add' ? <Plus size={17} /> : <Minus size={17} />}
            {direction === 'add' ? 'Hisobga qo‘shish' : 'Hisobdan ayirish'}
          </button>
          {selectedStudent && <p className="text-xs font-semibold text-slate-500 sm:col-span-2 lg:col-span-5">Tanlangan o‘quvchi balansi: <strong className="text-slate-900 dark:text-white">{selectedStudent.balance.toLocaleString('uz-UZ')} EC</strong>. Balans manfiy bo‘lishiga yo‘l qo‘yilmaydi.</p>}
        </form>
      </Panel>

      <Panel title="Sinf hamyonlari" sub="Balanslar shu qurilmada saqlanadi; o‘quvchilar bo‘yicha qidirish mumkin." action="CSV yuklab olish" actionIcon={ArrowDownToLine} onAction={exportBalances}>
        <label className="mb-4 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
          <Search size={16} className="text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="O‘quvchi yoki sinfni qidirish" />
        </label>
        <div className="space-y-2">
          {filteredAccounts.map((student) => (
            <button key={student.id} type="button" onClick={() => setStudentId(student.id)} className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 p-3 text-left transition ${studentId === student.id ? 'border-purple-400 bg-purple-50 dark:border-purple-700 dark:bg-purple-950/30' : 'border-slate-100 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'}`}>
              <span><strong className="block text-sm text-slate-900 dark:text-white">{student.name}</strong><span className="text-xs text-slate-500">{student.grade} sinf · faollik {student.activity}%</span></span>
              <Sticker tone="mint" size="sm">{student.balance.toLocaleString('uz-UZ')} EC</Sticker>
            </button>
          ))}
          {filteredAccounts.length === 0 && <p className="py-5 text-center text-sm text-slate-500">Qidiruv bo‘yicha o‘quvchi topilmadi.</p>}
        </div>
      </Panel>
    </div>
  );
}

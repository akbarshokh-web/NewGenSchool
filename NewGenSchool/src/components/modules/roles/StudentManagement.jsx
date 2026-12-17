import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, UserPlus, UsersRound } from 'lucide-react';
import Panel from '../../common/Panel';
import { useApp } from '../../../context/AppContext';
import { StudentAPI } from '../../../api/api.js';

const emptyForm = { fullName: '', username: '', classroom: '', password: '' };

export default function StudentManagement() {
  const { notify } = useApp();
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const loadStudents = useCallback(async () => {
    setBusy(true);
    try { const result = await StudentAPI.list(); if (!result) throw new Error('Backendga ulanib bo‘lmadi; o‘quvchi ro‘yxati yuklanmadi.'); setStudents(result.students || []); }
    catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  }, [notify]);
  useEffect(() => { const timer = window.setTimeout(loadStudents, 0); return () => window.clearTimeout(timer); }, [loadStudents]);

  const addStudent = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const result = await StudentAPI.create({ ...form, username: form.username.trim().toLowerCase() });
      if (!result?.student) throw new Error('Backendga ulanish yo‘q; o‘quvchi saqlanmadi.');
      setStudents((current) => [...current, result.student].sort((a, b) => a.fullName.localeCompare(b.fullName, 'uz')));
      setForm(emptyForm);
      notify('O‘quvchi maktab bazasiga saqlandi.', 'success');
    } catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  };

  const markAttendance = async (student, status) => {
    try {
      const result = await StudentAPI.markAttendance(student.id, status);
      if (!result?.attendance) throw new Error('Davomat saqlanmadi.');
      setStudents((current) => current.map((item) => item.id !== student.id ? item : {
        ...item,
        todayAttendance: result.attendance.status,
        attendanceDays: Math.max(0, item.attendanceDays + (item.todayAttendance === 'present' ? -1 : 0) + (result.attendance.status === 'present' ? 1 : 0))
      }));
      notify('Davomat MongoDB bazasiga yozildi.', 'success');
    } catch (error) { notify(error.message, 'error'); }
  };

  return <div className="space-y-5">
    <Panel title="Haqiqiy o‘quvchilar bazasi" sub="Ro‘yxat MongoDB dan olinadi; yangi hisob maktab login tizimiga saqlanadi." sticker="MAKTAB JAMOASI" stickerTone="cyan">
      <form onSubmit={addStudent} className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-bold">O‘quvchining to‘liq ismi<input required minLength={3} maxLength={100} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Login<input required minLength={3} maxLength={80} pattern="[A-Za-z0-9._-]+" autoComplete="off" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="ism.familiya" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Sinf<input required minLength={1} maxLength={30} value={form.classroom} onChange={(e) => setForm({ ...form, classroom: e.target.value })} placeholder="7-A" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Boshlang‘ich parol (kamida 12 belgi)<input required minLength={12} maxLength={200} type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-50 sm:col-span-2"><UserPlus size={17} /> O‘quvchini bazaga qo‘shish</button>
      </form>
      <p className="mt-3 text-xs text-slate-500">Parolni xavfsiz usulda o‘quvchiga yetkazing. Tizim parolning o‘zini saqlamaydi.</p>
    </Panel>
    <Panel title={`Bazadagi o‘quvchilar (${students.length})`} sub="Bu ro‘yxat backenddagi haqiqiy hisoblarni ko‘rsatadi." sticker="MONGODB" stickerTone="mint">
      <button type="button" onClick={loadStudents} disabled={busy} className="mb-3 inline-flex items-center gap-2 text-xs font-bold text-purple-700"><RefreshCw size={14} /> Yangilash</button>
      {students.length ? <div className="divide-y divide-slate-200 dark:divide-slate-700">{students.map((student) => <div key={student.id} className="flex flex-wrap items-center gap-3 py-3"><UsersRound size={18} className="text-purple-600" /><div className="min-w-0 flex-1"><p className="text-sm font-bold">{student.fullName}</p><p className="text-xs text-slate-500">@{student.username} · {student.classroom} · Davomat yozuvi: {student.attendanceDays || 0}</p><p className="text-[11px] text-slate-500">Bugun: {student.todayAttendance === 'present' ? 'Kelgan' : student.todayAttendance === 'absent' ? 'Kelmagan' : 'Belgilanmagan (0 yozuv)'}</p></div><div className="flex items-center gap-2"><button type="button" onClick={() => markAttendance(student, 'present')} className="rounded-lg bg-emerald-100 px-2.5 py-1.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">Kelgan</button><button type="button" onClick={() => markAttendance(student, 'absent')} className="rounded-lg bg-rose-100 px-2.5 py-1.5 text-xs font-bold text-rose-800 dark:bg-rose-950/50 dark:text-rose-200">Kelmagan</button><span className={`text-xs font-bold ${student.active ? 'text-emerald-600' : 'text-slate-400'}`}>{student.active ? 'Faol' : 'Faol emas'}</span></div></div>)}</div> : <p className="py-6 text-center text-sm text-slate-500">{busy ? 'Yuklanmoqda…' : 'Bazadan o‘quvchi topilmadi.'}</p>}
    </Panel>
  </div>;
}

import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import Panel from '../../common/Panel';
import { useApp } from '../../../context/AppContext';
import { AdminAPI } from '../../../api/api.js';

export default function ChangePassword() {
  const { notify } = useApp();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    if (form.newPassword !== form.confirmPassword) return notify('Yangi parollar bir xil emas.', 'warning');
    setBusy(true);
    try {
      const result = await AdminAPI.changeMyPassword(form.currentPassword, form.newPassword);
      if (!result?.ok) throw new Error('Backendga ulanish yo‘q; parol o‘zgarmadi.');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      notify('Parolingiz yangilandi.', 'success');
    } catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  };
  return <Panel title="Parolni o‘zgartirish" sub="Bu funksiya faqat tizimga kirgan maktab jamoasi hisoblari uchun ishlaydi." sticker="XAVFSIZLIK" stickerTone="lavender">
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <label className="text-xs font-bold sm:col-span-2">Joriy parol<input required type="password" autoComplete="current-password" value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
      <label className="text-xs font-bold">Yangi parol (12+ belgi)<input required minLength={12} maxLength={200} type="password" autoComplete="new-password" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
      <label className="text-xs font-bold">Yangi parolni tasdiqlang<input required minLength={12} maxLength={200} type="password" autoComplete="new-password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
      <button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-50 sm:col-span-2"><KeyRound size={16} /> Parolni yangilash</button>
    </form>
  </Panel>;
}

import { useCallback, useEffect, useState } from 'react';
import { KeyRound, RefreshCw, Users } from 'lucide-react';
import Panel from '../../common/Panel';
import { useApp } from '../../../context/AppContext';
import { AdminAPI } from '../../../api/api.js';

export default function UserManagement() {
  const { notify } = useApp();
  const [users, setUsers] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    setBusy(true);
    try { const data = await AdminAPI.listUsers(); if (!data) throw new Error('Backendga ulanib bo‘lmadi; hisoblar yuklanmadi.'); setUsers(data.users || []); }
    catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  }, [notify]);
  useEffect(() => { const timer = window.setTimeout(() => load(), 0); return () => window.clearTimeout(timer); }, [load]);

  const changePassword = async (event) => {
    event.preventDefault();
    if (!selectedId || newPassword.length < 12) return notify('Foydalanuvchini tanlang va kamida 12 belgili parol kiriting.', 'warning');
    setBusy(true);
    try { const result = await AdminAPI.changeUserPassword(selectedId, newPassword); if (!result?.ok) throw new Error('Backend ulanmagan.'); setNewPassword(''); notify(result.message, 'success'); }
    catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  };

  return <div className="space-y-5">
    <Panel title="Foydalanuvchilar va parollar" sub="Faqat Zavuch va Direktor boshqaradi. Parol xesh ko‘rinishida saqlanadi." sticker="SUPER ADMIN" stickerTone="lavender">
      <form onSubmit={changePassword} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-xs font-bold">Foydalanuvchi<select required value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"><option value="">Tanlang</option>{users.map((user) => <option key={user.id} value={user.id}>{user.fullName} · {user.username} ({user.role})</option>)}</select></label>
        <label className="text-xs font-bold">Yangi parol (kamida 12 belgi)<input required minLength={12} maxLength={200} type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-50"><KeyRound size={16} /> Parolni yangilash</button>
      </form>
    </Panel>
    <Panel title={`Hisoblar (${users.length})`} sub="Faol va o‘chirilgan hisoblar ro‘yxati" sticker="XODIMLAR" stickerTone="cyan">
      <button onClick={load} disabled={busy} className="mb-3 inline-flex items-center gap-2 text-xs font-bold text-purple-700"><RefreshCw size={14} /> Yangilash</button>
      {users.length ? <div className="divide-y divide-slate-200 dark:divide-slate-700">{users.map((user) => <div key={user.id} className="flex items-center gap-3 py-3"><Users size={18} className="text-purple-600" /><div className="min-w-0 flex-1"><p className="text-sm font-bold">{user.fullName} <span className="font-normal text-slate-500">@{user.username}</span></p><p className="text-xs text-slate-500">{user.role}{user.classroom ? ` · ${user.classroom}` : ''}</p></div><span className={`text-xs font-bold ${user.active ? 'text-emerald-600' : 'text-slate-400'}`}>{user.active ? 'Faol' : 'Faol emas'}</span></div>)}</div> : <p className="py-6 text-center text-sm text-slate-500">{busy ? 'Yuklanmoqda…' : 'Hisoblar ko‘rinmadi. Super Admin hisobida qayta urinib ko‘ring.'}</p>}
    </Panel>
  </div>;
}

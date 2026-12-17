import { useCallback, useEffect, useState } from 'react';
import { Cpu, Plus, Radio, Trash2, Copy, RefreshCw } from 'lucide-react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import { useApp } from '../../../context/AppContext';
import { IoTAPI } from '../../../api/api.js';

const STAFF_ROLES = ['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'];

export default function DeviceManagement() {
  const { role, notify } = useApp();
  const [devices, setDevices] = useState([]);
  const [form, setForm] = useState({ name: '', deviceId: '', location: '', classroom: '', noiseThresholdDb: 80 });
  const [busy, setBusy] = useState(false);
  const [deviceKey, setDeviceKey] = useState('');
  const load = useCallback(async () => {
    setBusy(true);
    try {
      const result = await IoTAPI.listDevices();
      setDevices(result?.devices || []);
    } catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  }, [notify]);

  useEffect(() => { const timer = window.setTimeout(() => load(), 0); return () => window.clearTimeout(timer); }, [load]);
  if (!STAFF_ROLES.includes(role)) return null;

  const addDevice = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const result = await IoTAPI.addDevice({ ...form, deviceId: form.deviceId.trim().toUpperCase(), classroom: form.classroom.trim() || 'Umumiy', noiseThresholdDb: Number(form.noiseThresholdDb) });
      if (!result?.deviceKey) throw new Error('Backendga ulanish yo‘q. ESP32 ni backend orqali qo‘shish uchun serverni ishga tushiring.');
      setDeviceKey(result.deviceKey);
      setForm({ name: '', deviceId: '', location: '', classroom: '', noiseThresholdDb: 80 });
      await load();
      notify('ESP32 qurilmasi backendga qo‘shildi.', 'success');
    } catch (error) { notify(error.message, 'error'); }
    finally { setBusy(false); }
  };

  const removeDevice = async (device) => {
    if (!window.confirm(`${device.deviceId} va unga tegishli loglarni o‘chirasizmi?`)) return;
    try {
      const result = await IoTAPI.removeDevice(device.deviceId);
      if (result?.ok) { setDevices((current) => current.filter((item) => item.deviceId !== device.deviceId)); notify('Qurilma va loglari o‘chirildi.', 'success'); }
      else notify('Backendga ulanish yo‘q; qurilma o‘chirilmadi.', 'error');
    } catch (error) { notify(error.message, 'error'); }
  };

  return <div className="space-y-5">
    <Panel title="ESP32 qurilmalarini boshqarish" sub="Qurilmalar backend va MongoDB da saqlanadi" sticker="QURILMA QO‘SHISH" stickerTone="cyan">
      <form onSubmit={addDevice} className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-bold">Qurilma nomi<input required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Masalan, Koridor sensori" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Qurilma ID<input required minLength={2} maxLength={40} pattern="[A-Za-z0-9_-]+" value={form.deviceId} onChange={(e) => setForm({ ...form, deviceId: e.target.value })} placeholder="ESP32-01" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Joylashuv<input required minLength={2} maxLength={100} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="2-qavat koridori" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Sinf<input maxLength={30} value={form.classroom} onChange={(e) => setForm({ ...form, classroom: e.target.value })} placeholder="9-A yoki Umumiy" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <label className="text-xs font-bold">Shovqin chegarasi (dB)<input type="number" min="0" max="200" value={form.noiseThresholdDb} onChange={(e) => setForm({ ...form, noiseThresholdDb: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" /></label>
        <button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-extrabold text-white hover:bg-purple-700 disabled:opacity-50 sm:col-span-2"><Plus size={17} /> Qurilmani qo‘shish</button>
      </form>
      {deviceKey && <div className="mt-4 break-all rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100"><b>Qurilma kaliti (faqat hozir ko‘rsatiladi):</b><code className="mt-2 block">{deviceKey}</code><button onClick={() => { navigator.clipboard?.writeText(deviceKey); notify('Kalit nusxalandi.', 'success'); }} className="mt-2 inline-flex items-center gap-2 font-bold"><Copy size={14} /> Nusxalash</button><button onClick={() => setDeviceKey('')} className="ml-4 font-bold">Yopish</button></div>}
    </Panel>
    <Panel title={`Ro‘yxatdagi qurilmalar (${devices.length})`} sub="Backenddan yuklandi" sticker="ESP32" stickerTone="mint">
      <button type="button" onClick={load} disabled={busy} className="mb-3 inline-flex items-center gap-2 text-xs font-bold text-purple-700"><RefreshCw size={14} /> Yangilash</button>
      {devices.length === 0 ? <div className="py-8 text-center text-sm text-slate-500">{busy ? 'Yuklanmoqda…' : 'Hali qurilma qo‘shilmagan yoki backend ulanmagan.'}</div> : <div className="space-y-3">{devices.map((device) => <article key={device.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700"><div className="flex items-center gap-3"><span className="rounded-xl bg-purple-100 p-2.5 text-purple-700 dark:bg-purple-950 dark:text-purple-300"><Cpu size={20} /></span><div><h3 className="text-sm font-black">{device.name}</h3><p className="text-xs text-slate-500">{device.deviceId} · {device.location} · {device.classroom}</p><p className="mt-1 text-[11px] text-slate-400">Holati: {device.status || 'kutilmoqda'} · Oxirgi signal: {device.lastSeen ? new Date(device.lastSeen).toLocaleString('uz-UZ') : 'hali yo‘q'}</p></div></div><div className="flex items-center gap-2"><Sticker tone={device.status === 'faol' ? 'mint' : 'yellow'} size="sm"><span className="inline-flex items-center gap-1"><Radio size={12} /> {device.status || 'kutilmoqda'}</span></Sticker>{role === 'Direktor' && <button type="button" aria-label={`${device.deviceId} qurilmasini o‘chirish`} onClick={() => removeDevice(device)} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"><Trash2 size={16} /></button>}</div></article>)}</div>}
    </Panel>
  </div>;
}

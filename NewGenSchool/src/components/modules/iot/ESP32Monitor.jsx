import { useCallback, useEffect, useState } from 'react';
import { Activity, AlertTriangle, Cpu, RefreshCw, Thermometer, Volume2, Wind, Droplets } from 'lucide-react';
import Panel from '../../common/Panel';
import Sticker from '../../common/Sticker';
import { IoTAPI } from '../../../api/api.js';
import { useApp } from '../../../context/AppContext';
import { speakUzbek } from '../../../utils/audioHelper.js';

export default function ESP32Monitor() {
  const { notify } = useApp();
  const [devices, setDevices] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [deviceData, logData] = await Promise.all([IoTAPI.listDevices(), IoTAPI.listLogs()]);
      if (!deviceData || !logData) throw new Error('Backenddan ma’lumot olinmadi. Internet, API manzili va login tokenini tekshiring.');
      setDevices(deviceData.devices || []);
      setLogs(logData.logs || []);
      setError('');
    } catch (requestError) {
      setError(requestError.message);
      notify(requestError.message, 'error');
    } finally { setLoading(false); }
  }, [notify]);

  useEffect(() => {
    const first = window.setTimeout(refresh, 0);
    const interval = window.setInterval(refresh, 10000);
    return () => { window.clearTimeout(first); window.clearInterval(interval); };
  }, [refresh]);

  const latest = logs[0];
  const metrics = [
    { label: 'Shovqin', value: latest?.noiseDb == null ? 'O‘lchov yo‘q' : `${latest.noiseDb} dB`, icon: Volume2 },
    { label: 'CO₂', value: latest?.co2Ppm == null ? 'O‘lchov yo‘q' : `${latest.co2Ppm} ppm`, icon: Wind },
    { label: 'Harorat', value: latest?.temperatureC == null ? 'O‘lchov yo‘q' : `${latest.temperatureC} °C`, icon: Thermometer },
    { label: 'Suv sizishi', value: latest?.waterLeak == null ? 'O‘lchov yo‘q' : (latest.waterLeak ? 'Aniqlandi' : 'Aniqlanmadi'), icon: Droplets }
  ];

  return <div className="space-y-5">
    <Panel title="ESP32 qurilmalaridan kelgan haqiqiy ma’lumotlar" sub={latest?.receivedAt ? `Oxirgi sensor paketi: ${new Date(latest.receivedAt).toLocaleString('uz-UZ')}` : 'Hali backendga sensor o‘lchovi kelmagan.'} sticker={loading ? 'YUKLANMOQDA' : `${devices.length} QURILMA`} stickerTone={error ? 'yellow' : 'mint'}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">Ko‘rsatkichlar random demo emas; backenddagi oxirgi sensor logidan olinadi.</p>
        <button type="button" onClick={refresh} disabled={loading} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-purple-700 hover:bg-purple-50 disabled:opacity-50"><RefreshCw size={14} /> Yangilash</button>
      </div>
      {error && <div role="alert" className="mb-4 rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800 dark:bg-rose-950/30 dark:text-rose-200">{error}</div>}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon }) => <div key={label} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><div className="flex items-center gap-2 text-xs font-bold text-slate-500"><Icon size={16} /> {label}</div><p className="mt-2 text-lg font-black">{value}</p></div>)}
      </div>
      {latest?.isCritical && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-700 dark:bg-rose-950/30 dark:text-rose-200">
          <div className="flex items-center gap-2"><AlertTriangle size={17} /> Sensor chegarasi buzilgan; xodimlarga alert yuborilgan.</div>
          <button
            type="button"
            onClick={() => speakUzbek(`Diqqat! ${latest.location || latest.classroom || latest.deviceId} hududida sensor chegarasi buzildi. Shovqin ${latest.noiseDb ?? 'noma’lum'} desibel${latest.waterLeak ? ', suv sizishi aniqlandi' : ''}.`)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-rose-700"
          >
            <Volume2 size={14} /> Ovozda ogohlantirish
          </button>
        </div>
      )}
    </Panel>

    <Panel title={`Haqiqiy qurilmalar (${devices.length})`} sub="ESP32 boshqaruv sahifasidan qo‘shilgan va MongoDB da saqlangan qurilmalar." sticker="QURILMA HOLATI" stickerTone="cyan">
      {devices.length ? <div className="grid gap-3 sm:grid-cols-2">{devices.map((device) => <article key={device.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700"><Cpu className="text-purple-600" size={20} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{device.name} · {device.deviceId}</p><p className="text-xs text-slate-500">{device.location} · {device.classroom}</p><p className="mt-1 text-[11px] text-slate-400">Oxirgi aloqa: {device.lastSeen ? new Date(device.lastSeen).toLocaleString('uz-UZ') : 'telemetriya kutilmoqda'}</p></div><Sticker tone={device.status === 'faol' ? 'mint' : 'yellow'} size="sm">{device.status || 'kutilmoqda'}</Sticker></article>)}</div> : <p className="py-6 text-center text-sm text-slate-500">{loading ? 'Yuklanmoqda…' : 'Bazaga ESP32 qurilmasi qo‘shilmagan.'}</p>}
    </Panel>

    <Panel title={`Oxirgi sensor yozuvlari (${logs.length})`} sub="API oxirgi 100 ta yozuvni ko‘rsatadi." sticker="IOT LOG" stickerTone="lavender">
      {logs.length ? <div className="space-y-2">{logs.map((log) => <article key={log._id || log.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-xs dark:border-slate-700"><div><b>{log.deviceId}</b><span className="ml-2 text-slate-500">{log.location} · {log.classroom}</span></div><div className="flex flex-wrap gap-x-3 gap-y-1 text-slate-600 dark:text-slate-300"><span>{log.noiseDb == null ? '—' : `${log.noiseDb} dB`}</span><span>{log.co2Ppm == null ? '—' : `${log.co2Ppm} ppm CO₂`}</span><span>{log.temperatureC == null ? '—' : `${log.temperatureC} °C`}</span><span>Suv: {log.waterLeak == null ? '—' : log.waterLeak ? 'ha' : 'yo‘q'}</span><span>{log.receivedAt ? new Date(log.receivedAt).toLocaleString('uz-UZ') : ''}</span></div></article>)}</div> : <div className="flex items-center justify-center gap-2 py-8 text-sm text-slate-500"><Activity size={17} /> Sensor telemetriyasi kelgach yozuvlar shu yerda ko‘rinadi.</div>}
    </Panel>
  </div>;
}

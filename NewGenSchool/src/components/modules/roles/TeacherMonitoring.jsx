import { useCallback, useEffect, useState } from 'react';
import { CalendarDays, RefreshCw, UsersRound } from 'lucide-react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import { todaySchedule } from '../../../data/mockData.js';
import { StudentAPI } from '../../../api/api.js';
import { useApp } from '../../../context/AppContext';

export default function TeacherMonitoring({ mode = 'all' }) {
  const { notify } = useApp();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [gradeFilter, setGradeFilter] = useState('Barchasi');
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await StudentAPI.list();
      if (!result) throw new Error('Haqiqiy o‘quvchi bazasiga ulanib bo‘lmadi.');
      setStudents(result.students || []);
    } catch (error) { notify(error.message, 'error'); }
    finally { setLoading(false); }
  }, [notify]);
  useEffect(() => { const timer = window.setTimeout(load, 0); return () => window.clearTimeout(timer); }, [load]);
  const classrooms = [...new Set(students.map((student) => student.classroom).filter(Boolean))].sort();
  const filteredStudents = gradeFilter === 'Barchasi' ? students : students.filter((student) => student.classroom === gradeFilter);

  return <div className="space-y-6">
    {(mode === 'all' || mode === 'monitoring') && <Panel title={`Maktab bazasidagi o‘quvchilar (${filteredStudents.length})`} sub="Ism, sinf va login backend MongoDB bazasidan yuklanadi." sticker="HAQIQIY HISOBLAR" stickerTone="mint">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {['Barchasi', ...classrooms].map((room) => <button key={room} type="button" onClick={() => setGradeFilter(room)} className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${gradeFilter === room ? 'border-purple-700 bg-purple-600 text-white' : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'}`}>{room}</button>)}
        <button type="button" onClick={load} disabled={loading} className="ml-auto inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-purple-700"><RefreshCw size={14} /> Yangilash</button>
      </div>
      {filteredStudents.length ? <div className="grid gap-3 sm:grid-cols-2">{filteredStudents.map((student) => <article key={student.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700"><UsersRound size={18} className="shrink-0 text-purple-600" /><div className="min-w-0"><p className="truncate text-sm font-bold">{student.fullName}</p><p className="text-xs text-slate-500">{student.classroom} · @{student.username}</p><p className="text-[11px] text-slate-500">Davomat yozuvlari: {student.attendanceDays || 0} · Bugun: {student.todayAttendance === 'present' ? 'kelgan' : student.todayAttendance === 'absent' ? 'kelmagan' : 'belgilanmagan (0)'}</p></div><Sticker tone={student.active ? 'mint' : 'yellow'} size="sm">{student.active ? 'Faol' : 'Faol emas'}</Sticker></article>)}</div> : <p className="py-8 text-center text-sm text-slate-500">{loading ? 'Bazadan yuklanmoqda…' : 'Tanlangan sinfda bazaga qo‘shilgan o‘quvchi yo‘q.'}</p>}
    </Panel>}
    {(mode === 'all' || mode === 'schedule') && <Panel title="Dars jadvali namunasi" sub="Jadval hozircha demo ma’lumot; bu maktab bazasidan olinmaydi." sticker="DEMO" stickerTone="yellow">
      <div className="grid gap-3 md:grid-cols-2">{todaySchedule.map((lesson, index) => <div key={`${lesson.subject}-${index}`} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><div className="flex items-center gap-3"><CalendarDays size={18} className="text-purple-600" /><div><p className="text-sm font-bold">{lesson.subject}</p><p className="text-xs text-slate-500">{lesson.time} · {lesson.room}</p></div></div><Sticker tone="lavender" size="sm">{lesson.status}</Sticker></div>)}</div>
    </Panel>}
  </div>;
}

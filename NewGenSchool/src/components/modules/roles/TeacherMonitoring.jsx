import { useState } from 'react';
import { motion } from 'motion/react';
import { Progress } from '@mantine/core';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import { UsersRound, CalendarDays, AlertTriangle, Sparkles } from 'lucide-react';
import { classStudentsList, todaySchedule } from '../../../data/mockData.js';
import { useApp } from '../../../context/AppContext';

export default function TeacherMonitoring({ mode = 'all' }) {
  const { addDisciplineCase, notify } = useApp();
  const [gradeFilter, setGradeFilter] = useState('9-A');

  const handleQuickReport = (student) => {
    addDisciplineCase({
      name: student.name,
      grade: student.grade,
      issue: "Dars paytida diqqatni jamlamaslik va vazifani bajarmaslik",
      type: "Dars intizomini buzish",
      severity: "OвЂrta"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      {(mode === 'all' || mode === 'monitoring') && (
        <Panel
          title={`Sinf Monitoringi (${gradeFilter} sinf)`}
          sub="OвЂquvchilar faolligi, davomati, oвЂrtacha bahosi va intizom holati"
          sticker="89.4% FAOLLIK"
          stickerTone="mint"
          stickerIcon="users"
        >
          <div className="flex items-center gap-2 mb-4">
            {['9-A', '9-B', '8-B'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 ${
                  gradeFilter === g
                    ? 'bg-purple-600 text-white border-purple-800'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {g} sinf
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {classStudentsList.map((st) => (
              <div
                key={st.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <UsersRound size={15} className="text-purple-600" />
                    <span className="font-black text-sm text-slate-900 dark:text-white">
                      {st.name}
                    </span>
                    <Sticker tone={st.status === 'Kuzatuvda' ? 'pink' : 'mint'} size="sm">
                      {st.status}
                    </Sticker>
                    <span className="text-[11px] font-bold text-slate-400">
                      {st.attendance} В· Baho: {st.avgGrade}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-slate-500 w-24">
                      Faollik: {st.activity}%
                    </span>
                    <div className="flex-1 max-w-xs">
                      <Progress
                        value={st.activity}
                        color={st.activity >= 85 ? 'teal' : 'yellow'}
                        size="sm"
                        radius="xl"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => notify(`${st.name}ga faolligi uchun +10 EduCoin ragвЂbat berildi!`, 'success')}
                    className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold flex items-center gap-1"
                  >
                    <Sparkles size={13} />
                    <span>+10 EC</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickReport(st)}
                    className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-extrabold flex items-center gap-1"
                  >
                    <AlertTriangle size={13} />
                    <span>Psixologga</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {(mode === 'all' || mode === 'schedule') && (
        <Panel
          title="Bugungi Dars Jadvali"
          sub="9-A sinf va STEM laboratoriyasi darslari"
          sticker="5 TA DARS"
          stickerTone="lavender"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {todaySchedule.map((s, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3">
                  <CalendarDays size={18} className="text-purple-600 shrink-0" />
                  <div>
                    <span className="text-xs font-black text-slate-900 dark:text-white block">
                      {s.subject}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {s.time} В· {s.room}
                    </span>
                  </div>
                </div>
                <Sticker tone={s.status === 'Joriy dars' ? 'yellow' : 'mint'} size="sm">
                  {s.status}
                </Sticker>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </motion.div>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import Sticker from '../../common/Sticker';
import Panel from '../../common/Panel';
import {
  Search,
  ShieldAlert,
  UserCheck,
  BellRing,
  Eye,
  CheckCircle2,
  Plus,
  CalendarClock,
  Crown
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export default function DisciplineSOSCenter() {
  const {
    role,
    disciplineCases,
    handleDisciplineAction,
    addDisciplineCase,
    sosAlerts,
    updateSOSStatus,
    psychologistPlans,
    addPsychologistPlan,
    togglePlanStatus
  } = useApp();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Barchasi');
  const [selectedCaseId, setSelectedCaseId] = useState(disciplineCases[0]?.id || null);

  // Yangi tartib buzish / bezorilik holati formasi
  const [showAddCase, setShowAddCase] = useState(false);
  const [newName, setNewName] = useState('');
  const [newGrade, setNewGrade] = useState('8-B');
  const [newType, setNewType] = useState('Bezorilik (Bulling)');
  const [newSeverity, setNewSeverity] = useState('Yuqori');
  const [newIssue, setNewIssue] = useState('');

  // Profilaktika rejasi formasi
  const [planStudent, setPlanStudent] = useState('');
  const [planGoal, setPlanGoal] = useState('');
  const [planDate, setPlanDate] = useState('Ertaga, 14:30');
  const [planMethod, setPlanMethod] = useState('Individual psixologik suhbat');

  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);
  const isPsychOrAdmin = ['Psixolog', 'Direktor', 'Zavuch'].includes(role);

  const visibleCases = disciplineCases.filter((c) => {
    const matchesQuery = `${c.name} ${c.grade} ${c.issue} ${c.type}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesFilter = statusFilter === 'Barchasi' || c.status === statusFilter;
    return matchesQuery && matchesFilter;
  });

  const selectedCase = disciplineCases.find((c) => c.id === selectedCaseId) || visibleCases[0] || null;

  const handleCreateCase = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newIssue.trim()) return;
    addDisciplineCase({
      name: newName.trim(),
      grade: newGrade,
      issue: newIssue.trim(),
      type: newType,
      severity: newSeverity
    });
    setNewName('');
    setNewIssue('');
    setShowAddCase(false);
  };

  const handleCreatePlan = (e) => {
    e.preventDefault();
    if (!planStudent.trim() || !planGoal.trim()) return;
    addPsychologistPlan({
      studentName: planStudent.trim(),
      goal: planGoal.trim(),
      date: planDate,
      method: planMethod
    });
    setPlanStudent('');
    setPlanGoal('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      {/* 1. Tartib buzuvchilar va bezorilar bilan ishlash oqimi */}
      <Panel
        title="Tartib buzuvchilar va Bulling nazorati"
        sub="Dars qilmayotgan, jim oвЂtirmayotgan yoki bezorilik qilayotgan oвЂquvchilar bilan ishlash oqimi"
        sticker={isSuperAdmin ? 'SUPER ADMIN BIRIKTIRUV' : 'PSIXOLOG NAZORATI'}
        stickerTone="pink"
        stickerIcon="shield"
        action={showAddCase ? 'Formani yopish' : 'Yangi holat qoвЂshish'}
        onAction={() => setShowAddCase(!showAddCase)}
        actionIcon={Plus}
      >
        {showAddCase && (
          <form
            onSubmit={handleCreateCase}
            className="mb-5 p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border-2 border-purple-200 dark:border-purple-800 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="OвЂquvchi F.I.Sh"
                required
                className="sm:col-span-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
              />
              <input
                type="text"
                value={newGrade}
                onChange={(e) => setNewGrade(e.target.value)}
                placeholder="Sinf (masalan: 8-B)"
                required
                className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
              />
              <select
                value={newSeverity}
                onChange={(e) => setNewSeverity(e.target.value)}
                className="px-3 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
              >
                <option value="Yuqori">Xavf: Yuqori</option>
                <option value="OвЂrta">Xavf: OвЂrta</option>
                <option value="Past">Xavf: Past</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="px-3 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
              >
                <option>Bezorilik (Bulling)</option>
                <option>Jim oвЂtirmaslik</option>
                <option>Dars qilmaslik</option>
                <option>Dars intizomini buzish</option>
              </select>
              <input
                type="text"
                value={newIssue}
                onChange={(e) => setNewIssue(e.target.value)}
                placeholder="Holat tafsiloti..."
                required
                className="sm:col-span-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl"
            >
              RoвЂyxatga kiritish va Psixologga biriktirish
            </button>
          </form>
        )}

        {/* Qidiruv va Filtr */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="OвЂquvchi ismi, sinfi yoki sabab boвЂyicha izlash..."
              className="w-full pl-9 pr-4 py-2.5 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-500 focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 text-xs font-bold bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
          >
            <option>Barchasi</option>
            <option>Yangi</option>
            <option>Kuzatuvda</option>
            <option>Suhbat belgilandi</option>
            <option>Ota-onaga xabar yuborildi</option>
            <option>Vazifani nazoratga olish</option>
            <option>Hal qilingan</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* O'quvchilar ro'yxati */}
          <div className="lg:col-span-7 space-y-2.5">
            {visibleCases.map((item) => {
              const active = selectedCase?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCaseId(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                    active
                      ? 'bg-purple-50/70 dark:bg-purple-950/30 border-purple-500 shadow-[3px_4px_0px_#9333ea]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-black text-sm text-slate-900 dark:text-white">
                        {item.name}
                      </span>
                      <Sticker tone="cyan" size="sm">{item.grade}</Sticker>
                      <Sticker tone={item.severity === 'Yuqori' ? 'pink' : 'yellow'} size="sm">
                        {item.type}
                      </Sticker>
                    </div>
                    <Sticker tone={item.status === 'Hal qilingan' ? 'mint' : 'lavender'} size="sm">
                      {item.status}
                    </Sticker>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {item.issue}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <span>MasвЂ™ul: {item.assignedTo}</span>
                    <span>Xabar berdi: {item.reportedBy}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tanlangan o'quvchi bo'yicha amallar paneli */}
          <div className="lg:col-span-5">
            {selectedCase ? (
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-200 dark:border-slate-700 space-y-4 sticky top-20">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Sticker tone={selectedCase.severity === 'Yuqori' ? 'pink' : 'yellow'} size="sm">
                      XAVF DARAJASI: {selectedCase.severity.toUpperCase()}
                    </Sticker>
                    <span className="text-xs font-bold text-slate-500">
                      Tarix: {selectedCase.historyCount} marta
                    </span>
                  </div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white">
                    {selectedCase.name} В· {selectedCase.grade}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-1">
                    {selectedCase.issue}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className={`p-2 rounded-xl border text-[10px] font-bold ${selectedCase.interviewScheduled ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white dark:bg-slate-900 border-slate-200 text-slate-400'}`}>
                    Suhbat: {selectedCase.interviewScheduled ? 'Bor' : 'YoвЂq'}
                  </div>
                  <div className={`p-2 rounded-xl border text-[10px] font-bold ${selectedCase.parentNotified ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white dark:bg-slate-900 border-slate-200 text-slate-400'}`}>
                    Ota-ona: {selectedCase.parentNotified ? 'Xabardor' : 'YoвЂq'}
                  </div>
                  <div className={`p-2 rounded-xl border text-[10px] font-bold ${selectedCase.underWatch ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-white dark:bg-slate-900 border-slate-200 text-slate-400'}`}>
                    Nazorat: {selectedCase.underWatch ? 'Faol' : 'Oddiy'}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => handleDisciplineAction(selectedCase.id, 'interview', selectedCase.name)}
                    className="w-full py-2.5 px-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-2 shadow-[2px_3px_0px_#4c1d95]"
                  >
                    <UserCheck size={15} />
                    <span>Profilaktik suhbatga chaqirish</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDisciplineAction(selectedCase.id, 'parent', selectedCase.name)}
                    className="w-full py-2.5 px-3 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold rounded-xl flex items-center justify-center gap-2"
                  >
                    <BellRing size={15} />
                    <span>Ota-onaga bildirishnoma yuborish</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDisciplineAction(selectedCase.id, 'watch', selectedCase.name)}
                    className="w-full py-2.5 px-3 bg-white dark:bg-slate-900 hover:bg-slate-100 text-slate-800 dark:text-slate-100 border-2 border-slate-300 dark:border-slate-600 text-xs font-extrabold rounded-xl flex items-center justify-center gap-2"
                  >
                    <Eye size={15} />
                    <span>Vazifani nazoratga olish</span>
                  </button>

                  {isSuperAdmin && (
                    <button
                      type="button"
                      onClick={() => handleDisciplineAction(selectedCase.id, 'assign_super', selectedCase.name)}
                      className="w-full py-2.5 px-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-2"
                    >
                      <Crown size={15} />
                      <span>Psixolog & Direktorga avtomatik biriktirish</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDisciplineAction(selectedCase.id, 'resolved', selectedCase.name)}
                    className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={15} />
                    <span>Holatni hal qilingan deb belgilash</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">OвЂquvchini tanlang</p>
            )}
          </div>
        </div>
      </Panel>

      {/* 2. Anonim Anti-Bulling SOS & Psixolog Profilaktika Rejasi (Psixolog + Super Admin) */}
      {isPsychOrAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Panel
            title="Anonim Anti-Bulling SOS Xabarlari"
            sub="OвЂquvchilardan kelgan maxfiy signallar (shaxsi sir saqlanadi)"
            sticker={`${sosAlerts.length} TA MUROJAAT`}
            stickerTone="pink"
            stickerIcon="shield"
          >
            <div className="space-y-3">
              {sosAlerts.map((sos) => (
                <div
                  key={sos.id}
                  className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border-2 border-rose-200 dark:border-rose-900 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <ShieldAlert size={16} className="text-rose-600" />
                      <span className="font-black text-xs text-slate-900 dark:text-white">
                        {sos.category}
                      </span>
                    </div>
                    <Sticker tone={sos.status === 'Hal qilingan' ? 'mint' : 'pink'} size="sm">
                      {sos.status}
                    </Sticker>
                  </div>
                  <p className="text-xs font-bold text-purple-800 dark:text-purple-300">
                    Joy: {sos.location} В· {sos.time}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900 p-2.5 rounded-xl border border-rose-100 dark:border-rose-900/40">
                    {sos.message}
                  </p>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => updateSOSStatus(sos.id, 'Tekshirilmoqda')}
                      className="px-3 py-1.5 bg-amber-100 text-amber-800 text-[11px] font-extrabold rounded-lg"
                    >
                      Tekshirishga olish
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSOSStatus(sos.id, 'Hal qilingan')}
                      className="px-3 py-1.5 bg-emerald-600 text-white text-[11px] font-extrabold rounded-lg"
                    >
                      Hal qilindi
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Suhbat va Profilaktika Rejasi"
            sub="Psixologik qoвЂllab-quvvatlash va xulq-atvor tuzatish jadvali"
            sticker="PSIXOLOG REJASI"
            stickerTone="lavender"
          >
            <form onSubmit={handleCreatePlan} className="space-y-2.5 mb-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={planStudent}
                  onChange={(e) => setPlanStudent(e.target.value)}
                  placeholder="OвЂquvchi yoki sinf (masalan: 8-B)"
                  required
                  className="px-3 py-2 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
                <input
                  type="text"
                  value={planDate}
                  onChange={(e) => setPlanDate(e.target.value)}
                  placeholder="Vaqti"
                  required
                  className="px-3 py-2 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <input
                type="text"
                value={planGoal}
                onChange={(e) => setPlanGoal(e.target.value)}
                placeholder="Profilaktika maqsadi..."
                required
                className="w-full px-3 py-2 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={planMethod}
                  onChange={(e) => setPlanMethod(e.target.value)}
                  placeholder="Metodika"
                  className="flex-1 px-3 py-2 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white text-xs font-extrabold rounded-lg"
                >
                  Reja qoвЂshish
                </button>
              </div>
            </form>

            <div className="space-y-2.5">
              {psychologistPlans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => togglePlanStatus(plan.id)}
                  className={`cursor-pointer p-3.5 rounded-xl border-2 transition-all flex items-start justify-between gap-3 ${
                    plan.done
                      ? 'bg-emerald-50/60 border-emerald-300 dark:bg-emerald-950/20'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <CalendarClock size={14} className="text-purple-600" />
                      <span className="font-black text-xs text-slate-900 dark:text-white">
                        {plan.studentName}
                      </span>
                      <span className="text-[11px] text-slate-400">В· {plan.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-medium">
                      {plan.goal}
                    </p>
                    <span className="text-[10px] text-purple-600 font-bold mt-1 inline-block">
                      Metod: {plan.method}
                    </span>
                  </div>
                  <Sticker tone={plan.done ? 'mint' : 'yellow'} size="sm">
                    {plan.done ? 'BAJARILDI' : 'REJADA'}
                  </Sticker>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}
    </motion.div>
  );
}

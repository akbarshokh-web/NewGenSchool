import MetricCard from './common/MetricCard';
import HeroBanner from './layout/HeroBanner';
import StudyHub from './modules/study/StudyHub';
import QuizGenerator from './modules/study/QuizGenerator';
import SilentWhisper from './modules/study/SilentWhisper';
import InclusiveBridge from './modules/inclusive/InclusiveBridge';
import EcoIoTHub from './modules/eco/EcoIoTHub';
import ESP32Monitor from './modules/iot/ESP32Monitor';
import DeviceManagement from './modules/iot/DeviceManagement';
import DisciplineSOSCenter from './modules/discipline/DisciplineSOSCenter';
import SafeHealthPanel from './modules/safety/SafeHealthPanel';
import NewGenMarket from './modules/market/NewGenMarket';
import SmartBuffet from './modules/market/SmartBuffet';
import VirtualClassroomCareer from './modules/virtual/VirtualClassroomCareer';
import ParentPortal from './modules/roles/ParentPortal';
import TeacherMonitoring from './modules/roles/TeacherMonitoring';
import SuperAdminConsole from './modules/roles/SuperAdminConsole';
import CoinManagement from './modules/roles/CoinManagement';
import UserManagement from './modules/roles/UserManagement';
import StudentManagement from './modules/roles/StudentManagement';
import ChangePassword from './modules/roles/ChangePassword';
import ESP32SetupGuide from './modules/iot/ESP32SetupGuide';
import { roleStatsData } from '../data/mockData.js';
import { useApp } from '../context/AppContext';

export default function DashboardRouter() {
  const { role, section, setSection, coins } = useApp();
  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);
  if (['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'].includes(role) && section === 'ESP32 qurilmalarini boshqarish') {
    return <DeviceManagement />;
  }
  const statsList = isSuperAdmin
    ? roleStatsData.SuperAdmin
    : roleStatsData[role] || roleStatsData['OвЂquvchi'];

  if (['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'].includes(role) && section === 'EduCoin boshqaruvi') {
    return <CoinManagement />;
  }
  if (isSuperAdmin && section === 'Foydalanuvchilar & Parollar') return <UserManagement />;
  if (['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'].includes(role) && section === 'O‘quvchilar bazasi') return <StudentManagement />;
  if (['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'].includes(role) && section === 'Parolni o‘zgartirish') return <ChangePassword />;
  if (['Ustoz', 'Psixolog', 'Zavuch', 'Direktor'].includes(role) && section === 'ESP32-S3-CAM o‘rnatish') return <ESP32SetupGuide />;

  const renderMetricGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {statsList.map((stat) => (
        <MetricCard
          key={stat.title}
          title={stat.title}
          value={stat.title.includes('EduCoin balansim') ? `${coins} EC` : stat.value}
          detail={stat.detail}
          iconName={stat.icon}
          tone={stat.tone}
          stickerText={stat.sticker}
        />
      ))}
    </div>
  );

  // 1. O'QUVCHI YO'NALISHLARI
  if (role === 'OвЂquvchi') {
    if (section === 'NewGen Study & AI') return <StudyHub />;
    if (section === 'Kamera & Inklyuziv') return <InclusiveBridge />;
    if (section === 'Eco & IoT + Daraxt') return <EcoIoTHub />;
    if (section === 'NewGen Market') return <NewGenMarket />;
    if (section === 'Aqlli Bufet') return <SmartBuffet />;
    if (section === 'Virtual Sinf & Kasb') return <VirtualClassroomCareer />;
    if (section === 'Safe & SOS') return <SafeHealthPanel />;

    return (
      <div className="space-y-8">
        <HeroBanner />
        {renderMetricGrid()}
        <StudyHub />
        <EcoIoTHub />
        <SafeHealthPanel />
      </div>
    );
  }

  // 2. OTA-ONA YO'NALISHLARI
  if (role === 'Ota-ona') {
    if (section === 'Farzand davomati & Jadval') return <ParentPortal mode="attendance" />;
    if (section === 'Qomat va Salomatlik') return <ParentPortal mode="health" />;
    if (section === 'EduCoin & Xaridlar') return <ParentPortal mode="coins" />;
    if (section === 'Ustoz va Psixolog bilan aloqa') return <ParentPortal mode="chat" />;

    return (
      <div className="space-y-8">
        <HeroBanner />
        {renderMetricGrid()}
        <ParentPortal mode="all" />
      </div>
    );
  }

  // 3. USTOZ YO'NALISHLARI
  if (role === 'Ustoz') {
    if (section === 'Sinf monitoringi') return <TeacherMonitoring mode="monitoring" />;
    if (section === 'Tovushsiz Shivir') return <SilentWhisper />;
    if (section === 'AI Test generatori') return <QuizGenerator />;
    if (section === 'Dars jadvali & Faollik') return <TeacherMonitoring mode="schedule" />;
    if (section === 'Sinf Shovqin Signallari') return <ESP32Monitor />;

    return (
      <div className="space-y-8">
        <HeroBanner />
        {renderMetricGrid()}
        <SilentWhisper />
        <TeacherMonitoring mode="monitoring" />
        <QuizGenerator />
      </div>
    );
  }

  // 4. PSIXOLOG YO'NALISHLARI
  if (role === 'Psixolog') {
    if (section === 'Anonim Anti-Bulling SOS') return <DisciplineSOSCenter />;
    if (section === 'ESP32 Shovqin & Janjal') return <ESP32Monitor />;
    if (section === 'Tartib buzuvchilar & Profilaktika') return <DisciplineSOSCenter />;
    if (section === 'Suhbatlar rejasi') return <DisciplineSOSCenter />;

    return (
      <div className="space-y-8">
        <HeroBanner />
        {renderMetricGrid()}
        <ESP32Monitor />
        <DisciplineSOSCenter />
      </div>
    );
  }

  // 5. DIREKTOR VA ZAVUCH (SUPER ADMIN вЂ” BARCHA MODULLAR OCHIQ)
  if (section === 'ESP32 IoT & Audio Jonli Oqim') return <ESP32Monitor />;
  if (section === 'Tartib buzuvchilar & Bulling oqimi') return <DisciplineSOSCenter />;
  if (section === 'Sinflar monitoringi & Eco-Ranking') {
    return (
      <div className="space-y-8">
        <EcoIoTHub />
        <TeacherMonitoring mode="all" />
      </div>
    );
  }
  if (section === 'NewGen Study & AI') return <StudyHub />;
  if (section === 'Kamera & Inklyuziv') return <InclusiveBridge />;
  if (section === 'NewGen Market & Bufet') {
    return (
      <div className="space-y-8">
        <NewGenMarket />
        <SmartBuffet />
      </div>
    );
  }
  if (section === 'Virtual Sinf & Kasb') return <VirtualClassroomCareer />;
  if (section === 'Moliyaviy hisobot & EduCoin aylanmasi') return <SuperAdminConsole mode="finance" />;
  if (section === 'Tizim va Rollar Boshqaruvi') return <SuperAdminConsole mode="security" />;

  return (
    <div className="space-y-8">
      <HeroBanner />
      {renderMetricGrid()}
      <ESP32Monitor />
      <DisciplineSOSCenter />
      <div className="grid grid-cols-1 gap-6">
        <EcoIoTHub />
        <SuperAdminConsole mode="all" />
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {[
          'NewGen Study & AI',
          'Kamera & Inklyuziv',
          'NewGen Market & Bufet',
          'Virtual Sinf & Kasb'
        ].map((quickSec) => (
          <button
            key={quickSec}
            type="button"
            onClick={() => setSection(quickSec)}
            className="px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-extrabold hover:bg-purple-100"
          >
            Modulga oвЂtish: {quickSec}
          </button>
        ))}
      </div>
    </div>
  );
}

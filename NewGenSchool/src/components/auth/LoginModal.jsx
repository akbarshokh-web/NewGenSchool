import { useState } from 'react';
import Sticker from '../common/Sticker';
import {
  X,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { AuthAPI, AdminAPI } from '../../api/api.js';

const serverRoles = { 'OвЂquvchi': 'student', 'Ota-ona': 'parent', Ustoz: 'teacher', Psixolog: 'psychologist', Zavuch: 'zavuch', Direktor: 'director' };

export default function LoginModal({
  role,
  onClose,
  onSuccess
}) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      if (mustChangePassword) {
        if (newPassword.length < 12) throw new Error('Yangi parol kamida 12 belgidan iborat bo‘lsin.');
        if (newPassword !== confirmPassword) throw new Error('Yangi parollar bir xil emas.');
        const changed = await AdminAPI.changeMyPassword(password, newPassword);
        if (!changed?.ok) throw new Error('Parol yangilanmadi. Yana urinib ko‘ring.');
        const user = { ...JSON.parse(localStorage.getItem('newgen_user') || '{}'), mustChangePassword: false };
        localStorage.setItem('newgen_user', JSON.stringify(user));
        onSuccess(role, user);
        return;
      }
      const result = await AuthAPI.login({ username: login, password });
      if (result.user.role !== serverRoles[role]) throw new Error('Bu login tanlangan rolga mos emas.');
      localStorage.setItem('newgen_token', result.token);
      localStorage.setItem('newgen_user', JSON.stringify(result.user));
      if (result.user.mustChangePassword) {
        setMustChangePassword(true);
        return;
      }
      onSuccess(role, result.user);
    } catch (requestError) {
      setError(requestError instanceof TypeError
        ? 'Backendga ulanib bo‘lmadi. Backendni ishga tushiring, VITE_API_URL va FRONTEND_URLS manzillarini tekshiring.'
        : requestError.status === 401
          ? 'Login yoki parol mos kelmadi. Maktab bazasidagi faol hisob ma’lumotlarini kiriting; namuna profillari ishlamaydi.'
        : requestError.message || 'Login yoki parolni tekshiring. Faqat maktab bazasiga qo‘shilgan faol hisoblar kira oladi.');
    }
    finally { setIsLoading(false); }
  };

  const isSuperAdmin = ['Direktor', 'Zavuch'].includes(role);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-[8px_10px_0px_#0f172a] animate-scale-up">
        {/* Yopish tugmasi */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors"
        >
          <X size={18} className="stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-800 flex items-center justify-center text-purple-600">
              <ShieldCheck size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Sticker tone={isSuperAdmin ? 'lavender' : 'mint'} icon={isSuperAdmin ? 'crown' : 'check'} size="sm">
                  {isSuperAdmin ? 'SUPER ADMIN' : role.toUpperCase()}
                </Sticker>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                {role} kabineti
              </h3>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            {mustChangePassword ? 'Bu vaqtinchalik parol. Davom etish uchun yangi parol belgilang.' : 'Maktab bazasiga qo‘shilgan hisob login va parolini kiriting. Namuna profillari bilan kirib bo‘lmaydi.'}
          </p>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!mustChangePassword && <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Foydalanuvchi logini
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User size={16} />
              </div>
              <input
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 text-sm font-semibold bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none focus:bg-white transition-all text-slate-900 dark:text-white"
                placeholder="Loginni kiriting"
              />
            </div>
          </div>}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              {mustChangePassword ? 'Boshlang‘ich parol' : 'Maxfiy parol'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock size={16} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-10 py-2.5 text-sm font-semibold bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none focus:bg-white transition-all text-slate-900 dark:text-white"
                placeholder="Parolni kiriting"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {mustChangePassword && <>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Yangi parol (kamida 12 belgi)<input type="password" required minLength={12} autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" /></label>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Yangi parolni tasdiqlang<input type="password" required minLength={12} autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" /></label>
          </>}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm rounded-xl shadow-[3px_4px_0px_#4c1d95] hover:shadow-[1px_2px_0px_#4c1d95] hover:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <span>{isLoading ? 'Tekshirilmoqda...' : mustChangePassword ? 'Yangi parolni saqlash' : 'Kabinetga kirish'}</span>
              <ArrowRight size={16} className="stroke-[2.5]" />
            </button>
          </div>
        </form>

        {error && <p role="alert" className="mt-3 rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-700 dark:bg-rose-950/40 dark:text-rose-200">{error}</p>}
      </div>
    </div>
  );
}

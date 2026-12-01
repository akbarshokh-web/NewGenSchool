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
  Sparkles
} from 'lucide-react';
import { userProfiles } from '../../data/mockData.js';

export default function LoginModal({
  role,
  onClose,
  onSuccess
}) {
  const profile = userProfiles[role] || userProfiles['OвЂquvchi'];

  const [login, setLogin] = useState(profile.login || '');
  const [password, setPassword] = useState('newgen2026');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onSuccess(role);
    }, 400);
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
            Xush kelibsiz, <b>{profile.name}</b>. Ekotizimga kirish uchun tizim parolini tasdiqlang.
          </p>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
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
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Maxfiy parol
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

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm rounded-xl shadow-[3px_4px_0px_#4c1d95] hover:shadow-[1px_2px_0px_#4c1d95] hover:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <span>{isLoading ? 'Tekshirilmoqda...' : 'Kabinetga kirish'}</span>
              <ArrowRight size={16} className="stroke-[2.5]" />
            </button>
          </div>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>Demo rejim faol</span>
          <button
            type="button"
            onClick={() => onSuccess(role)}
            className="font-bold text-purple-600 hover:underline flex items-center gap-1"
          >
            <span>Tezkor kirish (1-klik)</span>
            <Sparkles size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

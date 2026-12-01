import Sticker from './Sticker';
import { X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const config = {
    success: {
      tone: 'mint',
      icon: 'check',
      label: 'Muvaffaqiyatli',
      border: 'border-emerald-300 dark:border-emerald-800'
    },
    error: {
      tone: 'pink',
      icon: 'alert',
      label: 'Diqqat',
      border: 'border-rose-300 dark:border-rose-800'
    },
    warning: {
      tone: 'yellow',
      icon: 'alert',
      label: 'Ogohlantirish',
      border: 'border-amber-300 dark:border-amber-800'
    },
    info: {
      tone: 'cyan',
      icon: 'radio',
      label: 'Bildirishnoma',
      border: 'border-cyan-300 dark:border-cyan-800'
    }
  }[type] || {
    tone: 'mint',
    icon: 'check',
    label: 'Tayyor',
    border: 'border-emerald-300'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-[calc(100vw-3rem)] animate-bounce-short">
      <div className={`bg-white dark:bg-slate-900 border-2 ${config.border} rounded-2xl p-4 shadow-[4px_6px_0px_#0f172a] flex items-center justify-between gap-3`}>
        <div className="flex items-center gap-3">
          <Sticker tone={config.tone} icon={config.icon} size="sm">
            {config.label}
          </Sticker>
          <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
            {message}
          </p>
        </div>
        <button
          onClick={onClose}
          type="button"
          className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={16} className="stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}

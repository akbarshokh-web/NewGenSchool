import { X } from 'lucide-react';
import Sticker from './Sticker';

export default function Modal({
  isOpen,
  onClose,
  title,
  sub,
  sticker = null,
  stickerTone = 'lavender',
  children,
  maxWidth = 'max-w-lg'
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div
        className={`relative w-full ${maxWidth} bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-3xl p-6 sm:p-7 shadow-[6px_8px_0px_#0f172a] animate-scale-up`}
      >
        <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                {title}
              </h3>
              {sticker && (
                <Sticker tone={stickerTone} size="sm">
                  {sticker}
                </Sticker>
              )}
            </div>
            {sub && (
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                {sub}
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl transition-all"
          >
            <X size={18} className="stroke-[2.5]" />
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}

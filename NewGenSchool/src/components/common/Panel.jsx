import Sticker from './Sticker';
import { ArrowUpRight } from 'lucide-react';

export default function Panel({
  title,
  sub,
  sticker = null,
  stickerTone = 'lavender',
  stickerIcon = null,
  action = null,
  onAction = null,
  actionIcon: ActionIcon = ArrowUpRight,
  children,
  className = ''
}) {
  return (
    <section className={`bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-5 lg:p-6 shadow-[3px_4px_0px_#e2e8f0] dark:shadow-[3px_4px_0px_#1e293b] flex flex-col justify-between ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              {title}
            </h3>
            {sticker && (
              <Sticker tone={stickerTone} icon={stickerIcon} size="sm">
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

        {action && (
          <button
            onClick={onAction}
            type="button"
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:text-purple-300 dark:hover:bg-purple-900/50 rounded-lg border border-purple-200 dark:border-purple-800 transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <span>{action}</span>
            {ActionIcon && <ActionIcon size={14} className="stroke-[2.5]" />}
          </button>
        )}
      </div>

      <div className="flex-1">
        {children}
      </div>
    </section>
  );
}

import Sticker from './Sticker';
import * as Icons from 'lucide-react';

export default function MetricCard({
  title,
  value,
  detail,
  iconName = 'Activity',
  tone = 'lavender',
  stickerText = null,
  trend = null,
  onClick = null
}) {
  const Icon = Icons[iconName] || Icons.Activity;

  const toneBg = {
    lavender: 'bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-950/30 dark:border-purple-800',
    mint: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800',
    yellow: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800',
    pink: 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800',
    cyan: 'bg-cyan-50 text-cyan-600 border-cyan-200 dark:bg-cyan-950/30 dark:border-cyan-800',
    peach: 'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800'
  }[tone] || 'bg-slate-50 text-slate-700 border-slate-200';

  return (
    <div
      onClick={onClick}
      className={`relative bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-[3px_4px_0px_#e2e8f0] dark:shadow-[3px_4px_0px_#1e293b] hover:shadow-[5px_6px_0px_#cbd5e1] transition-all ${
        onClick ? 'cursor-pointer hover:-translate-y-1' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${toneBg}`}>
          <Icon size={20} className="stroke-[2.2]" />
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {value}
        </span>
        {stickerText && (
          <Sticker tone={tone} size="sm">
            {stickerText}
          </Sticker>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
        <span>{detail}</span>
        {trend && (
          <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}

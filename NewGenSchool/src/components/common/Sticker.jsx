import {
  Sparkles,
  Shield,
  Zap,
  Award,
  Heart,
  Leaf,
  Cpu,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Bot,
  Radio,
  Bell,
  Star,
  Crown,
  Lock,
  Target,
  Flame,
  Volume2,
  BookmarkCheck,
  TrendingUp
} from 'lucide-react';

// Sticker ichida aks etadigan maxsus SVG piktogrammalar xaritasi
const stickerIcons = {
  sparkles: Sparkles,
  shield: Shield,
  zap: Zap,
  award: Award,
  heart: Heart,
  leaf: Leaf,
  cpu: Cpu,
  eye: Eye,
  check: CheckCircle2,
  alert: AlertTriangle,
  bot: Bot,
  radio: Radio,
  bell: Bell,
  star: Star,
  crown: Crown,
  lock: Lock,
  target: Target,
  flame: Flame,
  audio: Volume2,
  badge: BookmarkCheck,
  trend: TrendingUp
};

// Cyberpunk-clean & EdTech sticker rang palitralari
const toneStyles = {
  lavender: {
    bg: 'bg-purple-100 dark:bg-purple-950/40',
    border: 'border-purple-500',
    text: 'text-purple-800 dark:text-purple-300',
    glow: 'shadow-[2px_3px_0px_#9333ea]',
    dot: 'bg-purple-500'
  },
  mint: {
    bg: 'bg-emerald-100 dark:bg-emerald-950/40',
    border: 'border-emerald-500',
    text: 'text-emerald-800 dark:text-emerald-300',
    glow: 'shadow-[2px_3px_0px_#059669]',
    dot: 'bg-emerald-500'
  },
  yellow: {
    bg: 'bg-amber-100 dark:bg-amber-950/40',
    border: 'border-amber-500',
    text: 'text-amber-900 dark:text-amber-300',
    glow: 'shadow-[2px_3px_0px_#d97706]',
    dot: 'bg-amber-500'
  },
  pink: {
    bg: 'bg-rose-100 dark:bg-rose-950/40',
    border: 'border-rose-500',
    text: 'text-rose-900 dark:text-rose-300',
    glow: 'shadow-[2px_3px_0px_#e11d48]',
    dot: 'bg-rose-500'
  },
  cyan: {
    bg: 'bg-cyan-100 dark:bg-cyan-950/40',
    border: 'border-cyan-500',
    text: 'text-cyan-900 dark:text-cyan-300',
    glow: 'shadow-[2px_3px_0px_#0891b2]',
    dot: 'bg-cyan-500'
  },
  peach: {
    bg: 'bg-orange-100 dark:bg-orange-950/40',
    border: 'border-orange-500',
    text: 'text-orange-900 dark:text-orange-300',
    glow: 'shadow-[2px_3px_0px_#ea580c]',
    dot: 'bg-orange-500'
  },
  blue: {
    bg: 'bg-blue-100 dark:bg-blue-950/40',
    border: 'border-blue-500',
    text: 'text-blue-900 dark:text-blue-300',
    glow: 'shadow-[2px_3px_0px_#2563eb]',
    dot: 'bg-blue-500'
  },
  white: {
    bg: 'bg-white',
    border: 'border-slate-800',
    text: 'text-slate-900',
    glow: 'shadow-[2px_3px_0px_#0f172a]',
    dot: 'bg-slate-800'
  }
};

export default function Sticker({
  children,
  tone = 'lavender',
  icon = null,
  size = 'md',
  rotate = null,
  className = ''
}) {
  const currentTone = toneStyles[tone] || toneStyles.lavender;
  const IconComponent = icon && stickerIcons[icon] ? stickerIcons[icon] : null;

  // Stiker o'lchamlari
  const sizeClasses = {
    sm: 'text-[9px] px-2 py-0.5 tracking-wider gap-1',
    md: 'text-[11px] px-2.5 py-1 tracking-wide gap-1.5',
    lg: 'text-xs px-3.5 py-1.5 tracking-wide gap-2 font-black'
  }[size] || 'text-[11px] px-2.5 py-1 gap-1.5';

  const iconSizes = {
    sm: 10,
    md: 12,
    lg: 14
  }[size] || 12;

  // O'ziga xos cyberpunk qiya ko'rinish
  const rotateClass = rotate 
    ? rotate 
    : tone === 'pink' 
      ? 'rotate-[-1.5deg]' 
      : tone === 'mint' 
        ? 'rotate-[1deg]' 
        : tone === 'yellow' 
          ? 'rotate-[-0.8deg]' 
          : 'rotate-[-0.5deg]';

  return (
    <span
      className={`inline-flex items-center font-extrabold uppercase border-2 select-none rounded-lg transition-transform hover:scale-105 ${currentTone.bg} ${currentTone.border} ${currentTone.text} ${currentTone.glow} ${sizeClasses} ${rotateClass} ${className}`}
      style={{ WebkitFontSmoothing: 'antialiased' }}
    >
      {/* Mini indikator yoki SVG nishon */}
      {IconComponent ? (
        <IconComponent size={iconSizes} className="shrink-0 stroke-[2.5]" />
      ) : (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${currentTone.dot} ring-1 ring-white/60 animate-pulse`} />
      )}
      
      <span className="leading-none whitespace-nowrap">{children}</span>
    </span>
  );
}

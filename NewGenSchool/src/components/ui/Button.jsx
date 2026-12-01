import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils.js';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-xs font-extrabold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 active:scale-95',
  {
    variants: {
      variant: {
        default:
          'bg-purple-600 text-white hover:bg-purple-700 border-2 border-purple-800 shadow-[2px_3px_0px_#4c1d95] hover:shadow-[4px_5px_0px_#4c1d95]',
        mint:
          'bg-emerald-600 text-white hover:bg-emerald-700 border-2 border-emerald-800 shadow-[2px_3px_0px_#065f46]',
        danger:
          'bg-rose-600 text-white hover:bg-rose-700 border-2 border-rose-800 shadow-[2px_3px_0px_#9f1239]',
        outline:
          'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-2 border-slate-300 dark:border-slate-700 hover:border-purple-500 shadow-[2px_3px_0px_#0f172a]',
        ghost:
          'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-purple-50 hover:text-purple-700 border border-slate-200 dark:border-slate-700'
      },
      size: {
        sm: 'h-8 px-3 text-[11px]',
        md: 'h-10 px-4 py-2 text-xs',
        lg: 'h-11 px-5 text-sm'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'md'
    }
  }
);

export function UIButton({ className, variant, size, children, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export default UIButton;

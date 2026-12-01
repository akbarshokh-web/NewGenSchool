import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils.js';

export const UITabs = TabsPrimitive.Root;

export function UITabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn(
        'inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-1.5 border-2 border-slate-200 dark:border-slate-700',
        className
      )}
      {...props}
    />
  );
}

export function UITabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-slate-600 dark:text-slate-400 transition-all cursor-pointer data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-[2px_2px_0px_#4c1d95]',
        className
      )}
      {...props}
    />
  );
}

export function UITabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      className={cn('mt-4 focus-visible:outline-none', className)}
      {...props}
    />
  );
}

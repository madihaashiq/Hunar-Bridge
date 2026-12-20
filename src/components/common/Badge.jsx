import { cn } from '../../utils/cn';

const tones = {
  neutral: 'bg-slate-100 text-slate-700',
  teal: 'bg-teal-50 text-teal-700 border border-teal-200',
  navy: 'bg-navy-50 text-navy-900 border border-navy-100',
  amber: 'bg-amber-50 text-amber-700 border border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border border-rose-200',
};

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', tones[tone], className)}>
      {children}
    </span>
  );
}

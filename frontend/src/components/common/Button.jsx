import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 shadow-soft',
  teal: 'bg-teal-500 text-white hover:bg-teal-600 shadow-soft',
  outline: 'border border-slate-300 bg-white text-navy-900 hover:bg-slate-50',
  ghost: 'text-slate-700 hover:bg-slate-100',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
};

export default function Button({ className, variant = 'primary', size = 'md', type = 'button', ...props }) {
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

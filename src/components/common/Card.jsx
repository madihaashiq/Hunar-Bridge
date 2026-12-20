import { cn } from '../../utils/cn';

export default function Card({ className, children, ...props }) {
  return (
    <div
      className={cn('rounded-2xl bg-white border border-slate-200/80 shadow-soft p-6', className)}
      {...props}
    >
      {children}
    </div>
  );
}

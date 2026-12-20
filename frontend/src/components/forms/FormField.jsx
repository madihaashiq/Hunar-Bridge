import { cn } from '../../utils/cn';

export default function FormField({ label, error, className, children }) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && <label className="block text-sm font-medium text-navy-900">{label}</label>}
      {children}
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  );
}

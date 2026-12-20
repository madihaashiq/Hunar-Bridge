import { Inbox } from 'lucide-react';
import Button from './Button';

export default function EmptyState({ title = 'No records found', description = 'Nothing matches your current filters.', actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-14 px-6 text-center">
      <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
        <Inbox className="h-6 w-6" />
      </div>
      <h4 className="text-base font-semibold text-navy-900">{title}</h4>
      <p className="mt-1 text-sm text-slate-500 max-w-sm">{description}</p>
      {actionLabel && onAction && (
        <Button className="mt-4" variant="teal" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

import { motion } from 'framer-motion';
import { fadeInUp } from '../../animations/variants';

export default function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <motion.div variants={fadeInUp} className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</span>
        {Icon && (
          <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-navy-900">{value ?? '—'}</span>
        {trend && <span className="text-xs font-medium text-teal-600">{trend}</span>}
      </div>
    </motion.div>
  );
}

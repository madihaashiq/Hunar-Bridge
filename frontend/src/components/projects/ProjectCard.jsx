import { Link } from 'react-router-dom';
import { Calendar, Layers, Users, Bookmark } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, formatCurrencyPKR } from '../../utils/formatters';

export default function ProjectCard({ project, onBookmark }) {
  return (
    <Card className="flex flex-col justify-between hover:shadow-elevated transition-all duration-200">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Badge tone="teal">{project.field || 'Engineering'}</Badge>
            <Badge tone="navy">{project.difficulty || 'Intermediate'}</Badge>
          </div>
          {onBookmark && (
            <button
              onClick={() => onBookmark(project.id)}
              className="text-slate-400 hover:text-teal-600 transition-colors"
              aria-label="Bookmark project"
            >
              <Bookmark className="h-4 w-4" />
            </button>
          )}
        </div>
        <Link to={`/projects/${project.id}`} className="block mt-3 group">
          <h3 className="text-lg font-semibold text-navy-900 group-hover:text-teal-600 transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2">{project.description}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> {project.participationType || 'Individual / Team'}
          </span>
          <span className="font-medium text-navy-900">
            {project.isPaid ? formatCurrencyPKR(project.stipend) : 'Verified Proof of Work'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" /> {project.companyName || 'Partner Company'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> {formatDate(project.deadline)}
          </span>
        </div>
      </div>
    </Card>
  );
}

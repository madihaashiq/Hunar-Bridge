import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { projectService } from '../../services/projectService';
import { useDebounce } from '../../hooks/useDebounce';
import { DEVELOPMENT_FIELDS, PROJECT_DIFFICULTIES } from '../../utils/constants';
import ProjectCard from '../../components/projects/ProjectCard';
import { SkeletonLoader } from '../../components/common/SkeletonLoader';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [field, setField] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 350);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['public-projects', { search: debouncedSearch, field, difficulty, page }],
    queryFn: () => projectService.list({ search: debouncedSearch, field, difficulty, page, limit: 9 }),
    retry: 1,
  });

  const projects = Array.isArray(data?.projects) ? data.projects : Array.isArray(data?.items) ? data.items : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy-900">Explore Projects</h1>
        <p className="text-sm text-slate-600 mt-1">Filter real industry projects by domain, difficulty, and deadline.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
        <div className="md:col-span-2 relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search projects, skills, companies..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
          />
        </div>
        <select value={field} onChange={(e) => { setField(e.target.value); setPage(1); }} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
          <option value="">All Fields</option>
          {DEVELOPMENT_FIELDS.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
        <select value={difficulty} onChange={(e) => { setDifficulty(e.target.value); setPage(1); }} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
          <option value="">All Difficulties</option>
          {PROJECT_DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {isLoading && <SkeletonLoader rows={4} />}
      {isError && (
        <EmptyState
          title="Unable to load projects"
          description="Connect your Flask REST API at VITE_API_BASE_URL to fetch live project listings."
          actionLabel="Retry"
          onAction={refetch}
        />
      )}
      {!isLoading && !isError && projects.length === 0 && (
        <EmptyState title="No matching projects" description="Try clearing your search or filter criteria." />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-center gap-3">
        <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
        <span className="text-sm text-slate-600">Page {page}</span>
        <Button variant="outline" size="sm" disabled={projects.length < 9} onClick={() => setPage((p) => p + 1)}>Next</Button>
      </div>
    </div>
  );
}

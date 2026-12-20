import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { projectService } from '../../services/projectService';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { SkeletonLoader } from '../../components/common/SkeletonLoader';

export default function ProjectDetailsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { notify } = useToast();
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  const { data: project, isLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => projectService.getById(projectId),
    retry: 1,
  });

  const applyMutation = useMutation({
    mutationFn: () => applicationService.create({ projectId, coverLetter }),
    onSuccess: () => {
      notify('Application submitted successfully.', 'success');
      setApplyOpen(false);
      setCoverLetter('');
    },
    onError: (err) => notify(err.message || 'Could not submit application.', 'error'),
  });

  if (isLoading) return <div className="max-w-5xl mx-auto px-4 py-12"><SkeletonLoader rows={5} /></div>;
  if (!project) return <div className="max-w-5xl mx-auto px-4 py-12"><Card>Project not found or backend offline.</Card></div>;

  const handleApplyClick = () => {
    if (!isAuthenticated) return navigate('/login');
    setApplyOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <Card>
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge tone="teal">{project.field}</Badge>
          <Badge tone="navy">{project.difficulty}</Badge>
        </div>
        <h1 className="text-3xl font-bold text-navy-900">{project.title}</h1>
        <p className="mt-4 text-slate-600 leading-relaxed">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {user?.role !== 'company' && (
            <Button variant="teal" onClick={handleApplyClick}>Apply for Project</Button>
          )}
          <Button variant="outline" onClick={() => projectService.toggleBookmark(projectId).then(() => notify('Bookmark updated.', 'info'))}>
            Save Project
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-semibold text-navy-900 mb-2">Deliverables & Requirements</h2>
          <p className="text-sm text-slate-600 whitespace-pre-line">{project.deliverables || 'Defined in project brief.'}</p>
        </Card>
        <Card>
          <h2 className="font-semibold text-navy-900 mb-2">Company & Mentorship</h2>
          <p className="text-sm text-slate-600">Company: {project.companyName || 'Verified Partner'}</p>
          <p className="text-sm text-slate-600 mt-1">Mentor: {project.mentorName || 'Assigned upon selection'}</p>
        </Card>
      </div>

      <Modal open={applyOpen} onClose={() => setApplyOpen(false)} title="Submit Project Application">
        <div className="space-y-4">
          <textarea
            rows={5}
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Explain your relevant experience, GitHub work, and approach..."
            className="w-full rounded-xl border border-slate-300 p-3 text-sm"
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setApplyOpen(false)}>Cancel</Button>
            <Button variant="teal" disabled={applyMutation.isPending} onClick={() => applyMutation.mutate()}>
              {applyMutation.isPending ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

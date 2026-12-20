import { Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LayoutDashboard, Building2, FolderKanban, Users, ClipboardCheck, Bell } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/dashboard/PageHeader';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import { companyService } from '../../services/companyService';

function CompanyOverview() {
  const { data } = useQuery({ queryKey: ['company-dashboard'], queryFn: companyService.getDashboard, retry: 1 });
  return (
    <div className="space-y-6">
      <PageHeader title="Company Workspace" subtitle="Publish briefs, evaluate applicants, assign mentors, and verify submissions." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Projects" value={data?.activeProjects ?? 0} icon={FolderKanban} />
        <StatCard label="Total Applications" value={data?.totalApplications ?? 0} icon={Users} />
        <StatCard label="Shortlisted" value={data?.shortlisted ?? 0} icon={ClipboardCheck} />
        <StatCard label="Completed" value={data?.completedProjects ?? 0} icon={Building2} />
      </div>
    </div>
  );
}

function CompanySection({ title, description }) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={description} />
      <Card><p className="text-sm text-slate-600">Wired to <code>/api/companies</code>, <code>/api/projects</code>, <code>/api/applications</code>, and <code>/api/submissions</code>.</p></Card>
    </div>
  );
}

export default function CompanyDashboard() {
  const navItems = [
    { label: 'Overview', to: '/company', end: true, icon: LayoutDashboard },
    { label: 'Profile', to: '/company/profile', icon: Building2 },
    { label: 'Projects', to: '/company/projects', icon: FolderKanban },
    { label: 'Applications', to: '/company/applications', icon: Users },
    { label: 'Evaluations', to: '/company/evaluations', icon: ClipboardCheck },
    { label: 'Notifications', to: '/company/notifications', icon: Bell },
  ];

  return (
    <DashboardLayout title="Company Portal" navItems={navItems}>
      <Routes>
        <Route index element={<CompanyOverview />} />
        <Route path="profile" element={<CompanySection title="Company Profile" description="Manage verification details and organization branding." />} />
        <Route path="projects" element={<CompanySection title="Project Management" description="Create, edit, publish, pause, close, or delete briefs." />} />
        <Route path="applications" element={<CompanySection title="Application Management" description="Compare candidates, shortlist, and assign mentors." />} />
        <Route path="evaluations" element={<CompanySection title="Project Evaluation" description="Score submissions and issue verified completion records." />} />
        <Route path="notifications" element={<CompanySection title="Notifications" description="Applicant and submission updates." />} />
      </Routes>
    </DashboardLayout>
  );
}

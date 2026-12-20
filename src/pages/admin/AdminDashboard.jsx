import { Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LayoutDashboard, Users, ShieldCheck, FolderCog, UserCog, FileText, Activity, Bot, Settings } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/dashboard/PageHeader';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import { adminService } from '../../services/adminService';

function AdminOverview() {
  const { data } = useQuery({ queryKey: ['admin-analytics'], queryFn: adminService.getAnalytics, retry: 1 });
  return (
    <div className="space-y-6">
      <PageHeader title="Administrator Control Center" subtitle="Platform telemetry, verifications, moderation, and audit logs." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Students" value={data?.totalStudents ?? 0} icon={Users} />
        <StatCard label="Companies" value={data?.totalCompanies ?? 0} icon={ShieldCheck} />
        <StatCard label="Mentors" value={data?.totalMentors ?? 0} icon={UserCog} />
        <StatCard label="Projects" value={data?.totalProjects ?? 0} icon={FolderCog} />
      </div>
    </div>
  );
}

function AdminSection({ title, description }) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={description} />
      <Card><p className="text-sm text-slate-600">Connected to <code>/api/admin</code> endpoints with server-authoritative authorization.</p></Card>
    </div>
  );
}

export default function AdminDashboard() {
  const navItems = [
    { label: 'Analytics', to: '/admin', end: true, icon: LayoutDashboard },
    { label: 'Users', to: '/admin/users', icon: Users },
    { label: 'Verifications', to: '/admin/verifications', icon: ShieldCheck },
    { label: 'Projects', to: '/admin/projects', icon: FolderCog },
    { label: 'Mentors', to: '/admin/mentors', icon: UserCog },
    { label: 'Reports', to: '/admin/reports', icon: FileText },
    { label: 'Audit Logs', to: '/admin/audit-logs', icon: Activity },
    { label: 'AI Analytics', to: '/admin/ai-analytics', icon: Bot },
    { label: 'Settings', to: '/admin/settings', icon: Settings },
  ];

  return (
    <DashboardLayout title="Admin Console" navItems={navItems}>
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminSection title="User Management" description="Activate or deactivate user accounts." />} />
        <Route path="verifications" element={<AdminSection title="Company Verifications" description="Approve or reject company credentials." />} />
        <Route path="projects" element={<AdminSection title="Project Moderation" description="Review flagged or pending project listings." />} />
        <Route path="mentors" element={<AdminSection title="Mentor Management" description="Manage mentor assignments and approvals." />} />
        <Route path="reports" element={<AdminSection title="Reports" description="Investigate platform reports." />} />
        <Route path="audit-logs" element={<AdminSection title="Audit Logs" description="Inspect immutable API and moderation logs." />} />
        <Route path="ai-analytics" element={<AdminSection title="AI Usage Analytics" description="Monitor skill-gap and assistant token metrics." />} />
        <Route path="settings" element={<AdminSection title="System Settings" description="Configure platform-wide rules." />} />
      </Routes>
    </DashboardLayout>
  );
}

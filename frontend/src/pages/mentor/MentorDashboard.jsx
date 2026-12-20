import { Routes, Route } from 'react-router-dom';
import { LayoutDashboard, UserCheck, FolderGit2, FileCheck, Calendar, Bell } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/dashboard/PageHeader';
import Card from '../../components/common/Card';

function MentorSection({ title, description }) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={description} />
      <Card><p className="text-sm text-slate-600">Scoped strictly to assigned projects and mentees enforced by Flask RBAC.</p></Card>
    </div>
  );
}

export default function MentorDashboard() {
  const navItems = [
    { label: 'Overview', to: '/mentor', end: true, icon: LayoutDashboard },
    { label: 'Profile', to: '/mentor/profile', icon: UserCheck },
    { label: 'Assigned Projects', to: '/mentor/projects', icon: FolderGit2 },
    { label: 'Submissions', to: '/mentor/submissions', icon: FileCheck },
    { label: 'Sessions', to: '/mentor/sessions', icon: Calendar },
    { label: 'Notifications', to: '/mentor/notifications', icon: Bell },
  ];

  return (
    <DashboardLayout title="Mentor Portal" navItems={navItems}>
      <Routes>
        <Route index element={<MentorSection title="Mentor Overview" subtitle="Guide assigned students, review milestones, and schedule sessions." />} />
        <Route path="profile" element={<MentorSection title="Mentor Profile" description="Update expertise and availability." />} />
        <Route path="projects" element={<MentorSection title="Assigned Projects" description="Monitor teams and student progress." />} />
        <Route path="submissions" element={<MentorSection title="Submission Reviews" description="Provide feedback and request revisions." />} />
        <Route path="sessions" element={<MentorSection title="Mentorship Sessions" description="Schedule and track session history." />} />
        <Route path="notifications" element={<MentorSection title="Notifications" description="Mentee and review notifications." />} />
      </Routes>
    </DashboardLayout>
  );
}

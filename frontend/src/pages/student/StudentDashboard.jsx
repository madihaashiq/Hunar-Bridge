import { Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LayoutDashboard, User, FolderSearch, FileCheck2, Users, Briefcase, Award, Sparkles, Bot, Bell } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/dashboard/PageHeader';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import { studentService } from '../../services/studentService';

function StudentOverview() {
  const { data } = useQuery({ queryKey: ['student-dashboard'], queryFn: studentService.getDashboard, retry: 1 });
  return (
    <div className="space-y-6">
      <PageHeader title="Student Workspace" subtitle="Track applications, active milestones, submissions, and verified credentials." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Profile Completion" value={`${data?.profileCompletion ?? 0}%`} icon={User} />
        <StatCard label="Active Projects" value={data?.activeProjectsCount ?? 0} icon={Briefcase} />
        <StatCard label="Applications" value={data?.applicationsCount ?? 0} icon={FileCheck2} />
        <StatCard label="Verified Credentials" value={data?.verifiedCount ?? 0} icon={Award} />
      </div>
      <Card>
        <h2 className="font-semibold text-navy-900">Recommended Next Steps</h2>
        <p className="text-sm text-slate-600 mt-1">
          Complete your profile, run the AI Skill Gap Analyzer, and submit repositories with clear README documentation before deadlines.
        </p>
      </Card>
    </div>
  );
}

function StudentSection({ title, description }) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={description} />
      <Card><p className="text-sm text-slate-600">Connected to Flask REST API endpoints under <code>/api/students</code>, <code>/api/teams</code>, <code>/api/submissions</code>, and <code>/api/ai</code>.</p></Card>
    </div>
  );
}

export default function StudentDashboard() {
  const navItems = [
    { label: 'Overview', to: '/student', end: true, icon: LayoutDashboard },
    { label: 'Profile', to: '/student/profile', icon: User },
    { label: 'Projects', to: '/student/projects', icon: FolderSearch },
    { label: 'Applications', to: '/student/applications', icon: FileCheck2 },
    { label: 'Teams', to: '/student/teams', icon: Users },
    { label: 'Active Projects', to: '/student/active-projects', icon: Briefcase },
    { label: 'Verified Portfolio', to: '/student/portfolio', icon: Award },
    { label: 'AI Skill Gap', to: '/student/ai-skill-gap', icon: Sparkles },
    { label: 'AI Assistant', to: '/student/ai-assistant', icon: Bot },
    { label: 'Notifications', to: '/student/notifications', icon: Bell },
  ];

  return (
    <DashboardLayout title="Student Portal" navItems={navItems}>
      <Routes>
        <Route index element={<StudentOverview />} />
        <Route path="profile" element={<StudentSection title="Student Profile" description="Manage university, semester, skills, resume, and links." />} />
        <Route path="projects" element={<StudentSection title="Project Discovery" description="Browse and bookmark industry briefs." />} />
        <Route path="applications" element={<StudentSection title="Applications" description="Monitor pending, shortlisted, accepted, and withdrawn applications." />} />
        <Route path="teams" element={<StudentSection title="Team Management" description="Create teams, invite members, and submit team applications." />} />
        <Route path="active-projects" element={<StudentSection title="Active Projects & Submissions" description="Track milestones, submit repos/demos, and view feedback." />} />
        <Route path="portfolio" element={<StudentSection title="Verified Portfolio" description="Share and export evaluated proof-of-work projects." />} />
        <Route path="ai-skill-gap" element={<StudentSection title="AI Skill Gap Analyzer" description="Compare current skills against industry requirements." />} />
        <Route path="ai-assistant" element={<StudentSection title="AI Assistant" description="Ask project-scoped and document-grounded questions." />} />
        <Route path="notifications" element={<StudentSection title="Notifications" description="Application, mentor, and verification alerts." />} />
      </Routes>
    </DashboardLayout>
  );
}

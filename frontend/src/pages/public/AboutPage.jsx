import Card from '../../components/common/Card';
import PageHeader from '../../components/dashboard/PageHeader';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <PageHeader
        title="About Hunar Bridge"
        subtitle="Bridging the industry-academia gap across Pakistani universities through structured execution."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold text-navy-900">Mission & Vision</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Our mission is to turn academic potential into verified industry readiness. Our vision is a transparent talent ecosystem where proof of work outweighs pedigree alone.
          </p>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-navy-900">Problem Statement</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Graduates often lack production-grade teamwork and code-review exposure, while companies face high screening overhead to identify reliable junior engineers.
          </p>
        </Card>
      </div>
      <Card>
        <h2 className="text-lg font-semibold text-navy-900">Platform Workflow & Expected Impact</h2>
        <ol className="mt-3 list-decimal list-inside space-y-2 text-sm text-slate-600">
          <li>Verified companies publish scoped projects with milestones and participation rules.</li>
          <li>Students or teams apply; companies shortlist and assign mentors.</li>
          <li>Participants ship repositories and demos under mentor and company evaluation.</li>
          <li>Approved projects generate verified portfolio credentials backed by SQL Server records.</li>
        </ol>
      </Card>
    </div>
  );
}

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <span className="h-8 w-8 rounded-lg bg-teal-500 text-navy-950 flex items-center justify-center font-extrabold">HB</span>
            Hunar Bridge
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Connecting Pakistani university students with industry through real projects, mentoring, and verified proof of work.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-teal-400">About</Link></li>
            <li><Link to="/projects" className="hover:text-teal-400">Explore Projects</Link></li>
            <li><Link to="/contact" className="hover:text-teal-400">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Join Ecosystem</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/register?role=student" className="hover:text-teal-400">Student Registration</Link></li>
            <li><Link to="/register?role=company" className="hover:text-teal-400">Company Registration</Link></li>
            <li><Link to="/register?role=mentor" className="hover:text-teal-400">Mentor Registration</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Governance</h4>
          <p className="text-xs text-slate-400">
            Backend-authoritative RBAC via Flask REST API and SQL Server. Verified completion credentials issued upon evaluation.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Hunar Bridge. All rights reserved.</span>
        <span>Built for Industry-Academia Collaboration in Pakistan</span>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles, Users } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { staggerContainer, fadeInUp } from '../../animations/variants';

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-3xl">
            <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 px-3.5 py-1 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" /> Pakistani University-to-Industry Ecosystem
            </motion.span>
            <motion.h1 variants={fadeInUp} className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Real Projects. Expert Mentoring. <span className="text-teal-400">Verified Proof of Work.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="mt-5 text-lg text-slate-300 leading-relaxed">
              Hunar Bridge connects Pakistani university students with industry partners, structured mentorship, and authenticated deliverables—replacing unverified resumes with real execution.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-3">
              <Link to="/register?role=student">
                <Button variant="teal" size="lg">Join as Student <ArrowRight className="h-4 w-4" /></Button>
              </Link>
              <Link to="/register?role=company">
                <Button variant="outline" size="lg">Post Industry Projects</Button>
              </Link>
              <Link to="/register?role=mentor">
                <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">Become a Mentor</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Layers, title: 'Industry-Scoped Challenges', text: 'Students apply individually or in teams to real briefs with milestones and deadlines.' },
            { icon: Users, title: 'Guided Mentorship', text: 'Assigned mentors review progress, conduct sessions, and provide revision feedback.' },
            { icon: ShieldCheck, title: 'Verified Portfolios', text: 'Evaluated repositories and demos become shareable, company-backed credentials.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="py-14 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">Ready to explore active briefs?</h2>
            <p className="text-sm text-slate-600 mt-1 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-600" /> Live listings sync directly with your Flask REST backend.
            </p>
          </div>
          <Link to="/projects"><Button variant="primary" size="lg">Explore Projects</Button></Link>
        </div>
      </section>
    </div>
  );
}

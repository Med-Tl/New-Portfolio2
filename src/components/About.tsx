import { GraduationCap, Network, ServerCog, MapPin, Award } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative py-24">
      <div className="wash wash-sky" aria-hidden />
      <div ref={ref} className={`section-shell reveal ${visible ? 'is-visible' : ''}`}>
        <p className="section-label">Who I Am</p>
        <h2 className="section-title">About Me</h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="glass-card p-7 leading-relaxed text-slate-300 lg:col-span-3">
            <p>
              I'm a Computer Systems Networking graduate from ISET Kairouan with a strong foundation in
              DevOps, cloud infrastructure, and network administration. Passionate about automating
              deployments and monitoring distributed systems, I've gained hands-on experience through both
              academic projects and professional internships. I thrive in environments that embrace agile
              methodologies and cutting-edge technologies.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl border border-surface-700/60 bg-surface-800/60 p-4 transition-colors hover:border-accent-500/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
                  <ServerCog size={22} />
                </span>
                <div>
                  <p className="font-semibold text-white">DevOps</p>
                  <p className="text-sm text-slate-400">CI/CD &amp; Automation</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl border border-surface-700/60 bg-surface-800/60 p-4 transition-colors hover:border-accent-500/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-glow/15 text-emerald-300">
                  <Network size={22} />
                </span>
                <div>
                  <p className="font-semibold text-white">Network</p>
                  <p className="text-sm text-slate-400">Enterprise Design</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card glass-card-hover p-7 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
                <GraduationCap size={22} />
              </span>
              <h3 className="text-lg font-semibold text-white">Education</h3>
            </div>
            <p className="mt-5 font-semibold text-white">
              Bachelor of IT in Computer System Networks
            </p>
            <p className="mt-1 font-mono text-sm text-accent-300">2021 – 2025</p>
            <p className="mt-3 text-sm text-slate-300">
              ISET Kairouan - Higher Institute of Technological Studies
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin size={14} className="text-accent-400" /> Kairouan, Tunisia
            </p>
            <div className="mt-5 rounded-xl border border-emerald-glow/25 bg-emerald-glow/10 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <Award size={16} /> Graduated with Honor: 18/20 Average
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Specialization: Network Engineering &amp; DevOps
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

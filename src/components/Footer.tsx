import { Terminal, Heart } from 'lucide-react';
import { profile, navLinks } from '@/data/portfolio';
import VisitCounter from '@/components/VisitCounter';

export default function Footer() {
  return (
    <footer className="relative border-t border-surface-700/50 py-14">
      <div className="section-shell">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2 font-mono font-semibold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400 ring-1 ring-accent-500/40">
                <Terminal size={18} />
              </span>
              {profile.brand}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Building scalable cloud infrastructure and automating the future, one pipeline at a time.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Navigation</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 transition-colors hover:text-accent-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Get In Touch</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent-300">
                  {profile.email}
                </a>
              </li>
              <li>{profile.location}</li>
              <li className="pt-1 font-mono text-xs text-slate-500">
                DevOps Engineer | Cloud Infrastructure | Network Specialist
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-surface-700/50 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="text-accent-400" /> using React and Tailwind — powered
            by {profile.name}
          </p>
          <VisitCounter />
        </div>
      </div>
    </footer>
  );
}

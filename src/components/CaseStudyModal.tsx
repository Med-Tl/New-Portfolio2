import { useEffect } from 'react';
import { X, Target, Route, Trophy, FolderGit2 } from 'lucide-react';
import type { Project } from '@/data/portfolio';

export default function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const details = project.caseStudyDetails;
  const sections = details
    ? [
        { icon: Target, label: 'The Challenge', text: details.challenge },
        { icon: Route, label: 'The Approach', text: details.approach },
        { icon: Trophy, label: 'The Outcome', text: details.outcome },
      ]
    : [];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      <div className="absolute inset-0 bg-surface-950/80 backdrop-blur-sm" onClick={onClose} />

      <div className="glass-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-surface-850 p-7 shadow-2xl sm:p-9">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-lg p-2 text-slate-400 transition-colors hover:bg-surface-700 hover:text-white"
          aria-label="Close case study"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
            <FolderGit2 size={24} />
          </span>
          <div>
            <p className="font-mono text-xs text-slate-500">{project.context}</p>
            <h3 className="text-xl font-bold text-white sm:text-2xl">{project.title}</h3>
          </div>
        </div>

        <p className="mt-5 leading-relaxed text-slate-300">{project.description}</p>

        {sections.length > 0 && (
          <div className="mt-7 space-y-4">
            {sections.map(({ icon: Icon, label, text }) => (
              <div
                key={label}
                className="rounded-xl border border-surface-700/60 bg-surface-800/60 p-5 transition-colors hover:border-accent-500/40"
              >
                <p className="flex items-center gap-2 font-semibold text-accent-300">
                  <Icon size={17} /> {label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-7">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Technologies Used
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

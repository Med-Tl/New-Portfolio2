import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Github,
  Images,
  Route,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import type { Project } from '@/data/portfolio';

export default function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeImage, setActiveImage] = useState(0);
  const gallery = project.gallery ?? [];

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
  const selectedImage = gallery[activeImage];

  const moveImage = (direction: number) => {
    setActiveImage((current) => (current + direction + gallery.length) % gallery.length);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      <div className="absolute inset-0 bg-surface-950/80 backdrop-blur-sm" onClick={onClose} />

      <div className="glass-card relative max-h-[88vh] w-full max-w-3xl overflow-y-auto bg-surface-850 p-7 shadow-2xl sm:p-9">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 rounded-lg p-2 text-slate-400 transition-colors hover:bg-surface-700 hover:text-white"
          aria-label="Close case study"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 pr-10">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
            <FolderGit2 size={24} />
          </span>
          <div>
            <p className="font-mono text-xs text-slate-500">{project.context}</p>
            <h3 className="text-xl font-bold text-white sm:text-2xl">{project.title}</h3>
          </div>
        </div>

        <p className="mt-5 leading-relaxed text-slate-300">{project.description}</p>

        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Images size={15} className="text-accent-400" /> Project Screenshots
            </p>
            {gallery.length > 1 && (
              <span className="font-mono text-xs text-slate-500">
                {activeImage + 1} / {gallery.length}
              </span>
            )}
          </div>

          {selectedImage ? (
            <div className="overflow-hidden rounded-2xl border border-surface-700/70 bg-surface-950/70">
              <div className="relative flex aspect-video items-center justify-center bg-surface-950/80 p-2 sm:p-4">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="h-full w-full rounded-xl object-contain"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => moveImage(-1)}
                      className="absolute left-3 rounded-full border border-surface-600 bg-surface-900/90 p-2 text-white shadow-lg transition-colors hover:border-accent-400 hover:text-accent-300"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(1)}
                      className="absolute right-3 rounded-full border border-surface-600 bg-surface-900/90 p-2 text-white shadow-lg transition-colors hover:border-accent-400 hover:text-accent-300"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
              <p className="border-t border-surface-700/60 px-4 py-3 text-center text-xs text-slate-400">
                {selectedImage.label}
              </p>
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-surface-600 bg-surface-950/45 px-6 text-center">
              <Images size={32} className="text-accent-400/70" />
              <p className="mt-3 font-medium text-slate-300">Screenshots coming soon</p>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                Project visuals will be added here as they become available.
              </p>
            </div>
          )}

          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`overflow-hidden rounded-lg border-2 bg-surface-950 transition-all ${
                    index === activeImage
                      ? 'border-accent-400 shadow-[0_0_16px_-5px_rgba(56,189,248,0.8)]'
                      : 'border-surface-700 opacity-60 hover:border-accent-500/60 hover:opacity-100'
                  }`}
                  aria-label={`Show ${image.label}`}
                >
                  <img src={image.src} alt="" className="aspect-video w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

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

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-7 w-full sm:w-auto"
          >
            {project.githubUrl.includes('github.com') ? <Github size={18} /> : <ExternalLink size={18} />}
            View Repository
            <ExternalLink size={15} />
          </a>
        )}
      </div>
    </div>
  );
}

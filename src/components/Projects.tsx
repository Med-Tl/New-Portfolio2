import { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import CaseStudyModal from '@/components/CaseStudyModal';

export default function Projects() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24">
      <div className="wash wash-amber" aria-hidden />
      <div ref={ref} className={`section-shell reveal ${visible ? 'is-visible' : ''}`}>
        <p className="section-label">What I've Built</p>
        <h2 className="section-title">Featured Projects</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="glass-card glass-card-hover group flex flex-col p-6"
              style={{ transitionDelay: `${(i % 3) * 60}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400 transition-all duration-300 group-hover:bg-accent-500 group-hover:text-surface-950 group-hover:rotate-6">
                  <FolderGit2 size={22} />
                </span>
                <span className="font-mono text-xs text-slate-500">{project.context}</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white transition-colors group-hover:text-accent-300">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="chip transition-colors group-hover:border-accent-400/50">
                    {t}
                  </span>
                ))}
              </div>

              {project.caseStudy && (
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent-400 transition-all hover:gap-2.5 hover:text-accent-300"
                >
                  View Case Study <ArrowUpRight size={16} />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
      {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

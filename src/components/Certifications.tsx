import { BadgeCheck, Clock, ExternalLink } from 'lucide-react';
import { certifications } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function Certifications() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="certifications" className="relative py-24">
      <div className="wash wash-cyan" aria-hidden />
      <div ref={ref} className={`section-shell reveal ${visible ? 'is-visible' : ''}`}>
        <p className="section-label">Continuous Learning</p>
        <h2 className="section-title">Certifications</h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert, i) => (
            <article
              key={cert.title}
              className="glass-card glass-card-hover flex flex-col p-6"
              style={{ transitionDelay: `${(i % 3) * 60}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    cert.status === 'earned'
                      ? 'bg-emerald-glow/15 text-emerald-300'
                      : 'bg-amber-400/15 text-amber-300'
                  }`}
                >
                  {cert.status === 'earned' ? <BadgeCheck size={20} /> : <Clock size={20} />}
                </span>
                <span
                  className={`chip ${
                    cert.status === 'earned'
                      ? ''
                      : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                  }`}
                >
                  {cert.status === 'earned' ? 'Earned' : 'In Progress'}
                </span>
              </div>

              <h3 className="mt-4 font-semibold leading-snug text-white">{cert.title}</h3>
              <p className="mt-1 font-mono text-xs text-accent-300">{cert.issuer}</p>
              <p className="mt-1 text-xs text-slate-500">{cert.date}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{cert.description}</p>

              {cert.verifyUrl && cert.status === 'earned' && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 transition-colors hover:text-accent-300"
                >
                  Verify Credential <ExternalLink size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

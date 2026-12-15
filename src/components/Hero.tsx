import { useEffect, useState } from 'react';
import { ArrowDown, Cloud, Network, Rocket, FileDown, MessageSquare } from 'lucide-react';
import { profile } from '@/data/portfolio';

const TYPED = ['DevOps Engineer', 'Cloud Architect', 'Network Specialist', 'Automation Advocate'];

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const speed = deleting ? 40 : 90;
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDeleting(true), 1600);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setIndex((i) => (i + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

const TERMINAL_LINES = [
  { cmd: 'kubectl get nodes', out: '3 nodes  Ready  control-plane,worker,worker' },
  { cmd: 'terraform apply -auto-approve', out: 'Apply complete! 12 resources added.' },
  { cmd: 'docker compose up -d --build', out: 'Built & started 5 services.' },
  { cmd: 'git push origin main', out: 'Pipeline triggered: build → test → deploy' },
];

export default function Hero() {
  const typed = useTypewriter(TYPED);
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setVisibleLines((n) => (n >= TERMINAL_LINES.length ? 1 : n + 1));
    }, 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-16">
      <div className="section-shell grid items-center gap-12 py-16 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-glow/30 bg-emerald-glow/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Work
          </div>

          <p className="font-mono text-accent-400">Hi, I'm</p>
          <h1 className="mt-2 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            {profile.name}
          </h1>
          <h2 className="mt-4 font-mono text-2xl font-semibold text-accent-300 sm:text-3xl">
            {typed}
            <span className="animate-blink text-accent-400">|</span>
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-slate-400">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary">
              <MessageSquare size={18} />
              Let's Talk
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FileDown size={18} />
              Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <Cloud size={16} className="text-accent-400" /> Cloud Infrastructure
            </span>
            <span className="flex items-center gap-2">
              <Rocket size={16} className="text-accent-400" /> CI/CD Automation
            </span>
            <span className="flex items-center gap-2">
              <Network size={16} className="text-accent-400" /> Network Design
            </span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="glass-card glass-card-hover overflow-hidden p-0 font-mono text-sm shadow-2xl shadow-accent-500/10">
            <div className="flex items-center gap-2 border-b border-surface-700/60 bg-surface-800/80 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 text-xs text-slate-400">tlili@devops: ~/infrastructure</span>
            </div>
            <div className="space-y-3 p-5">
              {TERMINAL_LINES.slice(0, visibleLines).map((line) => (
                <div key={line.cmd}>
                  <p className="text-slate-200">
                    <span className="text-emerald-400">➜</span> <span className="text-accent-300">~</span>{' '}
                    {line.cmd}
                  </p>
                  <p className="text-slate-500">{line.out}</p>
                </div>
              ))}
              <p className="text-slate-200">
                <span className="text-emerald-400">➜</span> <span className="text-accent-300">~</span>{' '}
                <span className="animate-blink text-accent-400">▋</span>
              </p>
            </div>
          </div>
          <div className="absolute -right-4 -top-4 rounded-xl border border-surface-600 bg-surface-850/90 px-4 py-2 font-mono text-xs text-emerald-300 shadow-lg backdrop-blur animate-float">
            Deploying... ✓
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-accent-400"
        aria-label="Scroll to about"
      >
        <ArrowDown size={24} className="animate-bounce" />
      </a>
    </section>
  );
}

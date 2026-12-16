import { useState, type FormEvent } from 'react';
import { Mail, Linkedin, Github, GitBranch, Link2, MapPin, Send, LoaderCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { profile } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

const inputClasses =
  'w-full rounded-xl border border-surface-600 bg-surface-800/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-accent-400 focus:ring-2 focus:ring-accent-500/30';

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({ name: '', email: '', subject: 'Project Inquiry', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (field: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('contact_messages').insert(form);
    if (error) {
      setErrorMsg(
        'Your message could not be sent. Please double-check the fields (name, email, subject of at least 3 characters, message of at least 10 characters) and try again.'
      );
      setStatus('error');
      return;
    }
    setStatus('sent');
    setForm({ name: '', email: '', subject: 'Project Inquiry', message: '' });
  };

  const channels = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'mohamed-tlili11', href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: 'Med-Tl', href: profile.github },
    { icon: GitBranch, label: 'GitLab', value: 'Med-Tl', href: profile.gitlab },
    { icon: Link2, label: 'Linktree', value: 'All Links', href: profile.linktree },
    { icon: MapPin, label: 'Location', value: profile.location, href: null },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="wash wash-rose" aria-hidden />
      <div ref={ref} className={`section-shell reveal ${visible ? 'is-visible' : ''}`}>
        <p className="section-label">Let's Connect</p>
        <h2 className="section-title">Get In Touch</h2>
        <p className="mt-4 max-w-2xl text-slate-400">
          Ready to collaborate on your next DevOps project? Let's discuss how we can build something
          amazing together.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-2xl border border-emerald-glow/25 bg-emerald-glow/10 p-5">
              <p className="flex items-center gap-2 font-semibold text-emerald-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                Open for work
              </p>
              <p className="mt-2 text-sm text-slate-300">
                I am currently available for freelance projects and full-time positions.
              </p>
            </div>

            {channels.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="flex items-center gap-4 rounded-xl border border-surface-700/60 bg-surface-850/70 p-4 transition-all duration-300 hover:border-accent-500/50 hover:bg-surface-800/80 hover:-translate-y-0.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
                    <p className="truncate text-sm font-medium text-slate-200">{value}</p>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </div>

          <div className="glass-card p-7 lg:col-span-3">
            {status === 'sent' ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 size={56} className="text-emerald-400" />
                <h3 className="mt-5 text-xl font-semibold text-white">Message sent!</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  Thanks for reaching out — I'll get back to you as soon as possible.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-ghost mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={update('name')}
                      placeholder="John Doe"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={update('email')}
                      placeholder="john@example.com"
                      className={inputClasses}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Subject
                  </label>
                  <input
                    id="subject"
                    required
                    minLength={3}
                    value={form.subject}
                    onChange={update('subject')}
                    placeholder="Project Inquiry"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    minLength={10}
                    rows={5}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell me about your project..."
                    className={`${inputClasses} resize-y`}
                  />
                </div>

                {status === 'error' && (
                  <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
                    <AlertTriangle size={18} className="mt-0.5 shrink-0" />
                    {errorMsg}
                  </p>
                )}

                <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60">
                  {status === 'sending' ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

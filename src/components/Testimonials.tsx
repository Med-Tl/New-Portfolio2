import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Quote, Star, Plus, LoaderCircle, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/hooks/useReveal';

interface Testimonial {
  id: string;
  author_name: string;
  author_role: string;
  rating: number;
  content: string;
  created_at: string;
}

const inputClasses =
  'w-full rounded-xl border border-surface-600 bg-surface-800/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-accent-400 focus:ring-2 focus:ring-accent-500/30';

function Stars({ value, className = 'text-amber-400' }: { value: number; className?: string }) {
  return (
    <span className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={15} className={i < value ? 'fill-current' : 'opacity-30'} />
      ))}
    </span>
  );
}

function TestimonialForm({ onDone }: { onDone: () => void }) {
  const [form, setForm] = useState({ name: '', role: '', rating: 5, message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('testimonials').insert({
      author_name: form.name,
      author_role: form.role,
      rating: form.rating,
      content: form.message,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setForm({ name: '', role: '', rating: 5, message: '' });
    onDone();
  };

  if (status === 'sent') {
    return (
      <div className="glass-card flex flex-col items-center justify-center p-10 text-center">
        <CheckCircle2 size={48} className="text-emerald-400" />
        <h3 className="mt-4 text-lg font-semibold text-white">Thank you!</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-400">
          Your recommendation has been published. It means a lot.
        </p>
        <button onClick={onDone} className="btn-ghost mt-6">
          Close
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass-card space-y-5 p-7">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Leave a Recommendation</h3>
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-surface-700 hover:text-white"
          aria-label="Close form"
        >
          <X size={18} />
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="t-name" className="mb-1.5 block text-sm font-medium text-slate-300">
            Your Name
          </label>
          <input
            id="t-name"
            required
            minLength={2}
            maxLength={80}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Jane Smith"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="t-role" className="mb-1.5 block text-sm font-medium text-slate-300">
            Role / Company
          </label>
          <input
            id="t-role"
            required
            minLength={2}
            maxLength={100}
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            placeholder="Team Lead at Acme Corp"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-sm font-medium text-slate-300">Rating</span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setForm((f) => ({ ...f, rating: n }))}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              className="transition-transform hover:scale-125"
            >
              <Star size={26} className={n <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="t-message" className="mb-1.5 block text-sm font-medium text-slate-300">
          Recommendation
        </label>
        <textarea
          id="t-message"
          required
          minLength={10}
          maxLength={1000}
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Share your experience working with Mohamed..."
          className={`${inputClasses} resize-y`}
        />
      </div>

      {status === 'error' && (
        <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          Your recommendation could not be submitted. Please check the fields and try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? (
          <>
            <LoaderCircle size={18} className="animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Quote size={18} /> Submit Recommendation
          </>
        )}
      </button>
    </form>
  );
}

export default function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('testimonials')
      .select('id, author_name, author_role, rating, content, created_at')
      .order('created_at', { ascending: false })
      .limit(24);
    if (error) {
      setLoadError(true);
    } else {
      setItems(data ?? []);
      setLoadError(false);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section id="testimonials" className="relative py-24">
      <div className="wash wash-teal" aria-hidden />
      <div ref={ref} className={`section-shell reveal ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label">Kind Words</p>
            <h2 className="section-title">Testimonials</h2>
          </div>
          {!showForm && (
            <button onClick={() => setShowForm(true)} className="btn-ghost text-sm">
              <Plus size={16} /> Leave a Recommendation
            </button>
          )}
        </div>

        {showForm ? (
          <div className="mt-10">
            <TestimonialForm
              onDone={() => {
                setShowForm(false);
                load();
              }}
            />
          </div>
        ) : loading ? (
          <div className="mt-10 flex items-center justify-center py-12">
            <LoaderCircle size={32} className="animate-spin text-accent-400" />
          </div>
        ) : loadError ? (
          <p className="mt-10 flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
            <AlertTriangle size={18} /> Recommendations could not be loaded right now. Please try again
            later.
          </p>
        ) : items.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-surface-600 p-10 text-center text-slate-400">
            No recommendations yet — be the first to leave one.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item, i) => (
              <figure
                key={item.id}
                className="glass-card glass-card-hover relative flex flex-col p-6"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <Quote
                  size={40}
                  className="absolute right-5 top-5 text-accent-500/15"
                  aria-hidden
                />
                <Stars value={item.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                  "{item.content}"
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-surface-700/60 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500/15 font-semibold text-accent-300">
                    {item.author_name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{item.author_name}</p>
                    <p className="truncate text-xs text-slate-400">{item.author_role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

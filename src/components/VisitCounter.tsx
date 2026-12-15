import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { supabase } from '@/lib/supabase';

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

/** Live portfolio view counter, backed by an atomic database function. */
export default function VisitCounter() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const { data, error } = await supabase.rpc('increment_visits');
      if (!cancelled && !error && data !== null && data !== undefined) {
        setVisits(Number(data));
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  if (visits === null) return null;

  return (
    <div
      className="flex items-center gap-2 rounded-full border border-surface-600/70 bg-surface-850/80 px-4 py-1.5 font-mono text-xs text-slate-400 backdrop-blur"
      title="Total portfolio views"
    >
      <Eye size={14} className="text-accent-400" />
      <span>
        <span className="font-semibold text-accent-300">{formatCount(visits)}</span> views
      </span>
    </div>
  );
}

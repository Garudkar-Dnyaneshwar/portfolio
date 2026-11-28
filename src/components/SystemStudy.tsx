'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { SceneSettings } from '@/lib/systemScene';
function subscribeReducedMotion(listener: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const serverReducedMotion = () => true;

export function SystemStudy() {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, serverReducedMotion);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<{ update: (settings: SceneSettings) => void; dispose: () => void } | null>(null);
  const settings = useRef<SceneSettings>({ enabled: false });

  useEffect(() => {
    settings.current = { enabled: !reduced };
    engine.current?.update(settings.current);
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
    return () => { delete document.documentElement.dataset.motion; };
  }, [reduced]);

  useEffect(() => {
    let cancelled = false;
    import('@/lib/systemScene').then(({ createSystemScene }) => {
      if (cancelled || !host.current) return;
      try {
        engine.current = createSystemScene(host.current, settings.current, () => setStatus('fallback'));
        setStatus('ready');
      } catch {
        setStatus('fallback');
      }
    }).catch(() => { if (!cancelled) setStatus('fallback'); });
    return () => { cancelled = true; engine.current?.dispose(); engine.current = null; };
  }, []);

  return (
    <div className="system-study" aria-hidden="true" data-status={status} data-motion={reduced ? 'reduced' : 'playing'}>
      <div className="study-viewport" ref={host} />
    </div>
  );
}

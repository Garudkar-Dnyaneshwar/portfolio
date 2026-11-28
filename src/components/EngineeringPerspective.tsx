'use client';

import { useEffect, useRef, useState } from 'react';

const perspectives = [
  { id: 'code', label: 'Code', detail: 'AI helps me implement faster. I stay responsible for understanding the code, debugging failures and testing the result.' },
  { id: 'system', label: 'System', detail: 'I work through data models, APIs and system boundaries, weighing security, reliability, performance and cost.' },
  { id: 'team', label: 'Team', detail: 'I connect sales, clients, design, development and support around clear priorities.' },
] as const;

/** A visual of professional focus, not an employer organisation or architecture. */
export function EngineeringPerspective() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;
    root.dataset.enhanced = 'true';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let hovered = root.matches(':hover');
    let focused = root.contains(document.activeElement);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(timer);
      const running = playing && visible && !document.hidden && !motion.matches && !hovered && !focused;
      root.dataset.autoRunning = String(running);
      if (running) timer = setTimeout(() => {
        setActive(current => (current + 1) % perspectives.length);
        schedule();
      }, 5000);
    };
    const enter = (event: PointerEvent) => { if (event.pointerType !== 'touch') { hovered = true; schedule(); } };
    const leave = () => { hovered = false; schedule(); };
    const focusIn = () => { focused = true; schedule(); };
    const focusOut = (event: FocusEvent) => { focused = root.contains(event.relatedTarget as Node | null); schedule(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      schedule();
    }, { threshold: [0, .2] });
    observer.observe(root);
    root.addEventListener('pointerenter', enter);
    root.addEventListener('pointerleave', leave);
    root.addEventListener('focusin', focusIn);
    root.addEventListener('focusout', focusOut);
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      root.removeEventListener('pointerenter', enter);
      root.removeEventListener('pointerleave', leave);
      root.removeEventListener('focusin', focusIn);
      root.removeEventListener('focusout', focusOut);
      document.removeEventListener('visibilitychange', schedule);
      motion.removeEventListener('change', schedule);
      delete root.dataset.autoRunning;
      delete root.dataset.enhanced;
    };
  }, [playing]);

  return (
    <div className="engineering-perspective" ref={host}>
      <fieldset className="perspective-selector" data-appear="fade">
        <legend className="sr-only">Explore my engineering perspective</legend>
        {perspectives.map(({ id, label }, index) => (
          <label key={id}>
            <input type="radio" name="perspective" value={id} checked={active === index} onChange={() => setActive(index)} aria-controls={`perspective-${id}`} aria-describedby={`perspective-${id}`} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className="perspective-drawing" aria-hidden="true" data-appear="turn">
        <div className="perspective-panel perspective-panel-code" data-perspective="code">
          <p className="perspective-title">Understand what ships</p>
          <div className="change-review">
            <svg className="change-glyph" viewBox="0 0 80 80" fill="none"><path d="m25 24-16 16 16 16m30-32 16 16-16 16M46 16 34 64" /></svg>
            <div className="review-lines">
              {['Understand the logic', 'Debug the failure', 'Test the result'].map((label, index) => <div className="review-line" key={label}><span className="review-number">0{index + 1}</span><span>{label}</span><span className="review-mark" /></div>)}
            </div>
          </div>
        </div>
        <div className="perspective-panel perspective-panel-system" data-perspective="system">
          <p className="perspective-title">See the trade-offs</p>
          <div className="tradeoff-map">
            <svg viewBox="0 0 360 180" preserveAspectRatio="none" fill="none"><path className="perspective-trace" pathLength="1" d="M180 90 72 30M180 90l108-60M180 90 72 150M180 90l108 60" /></svg>
            <span className="tradeoff-center">A change</span>
            <span className="tradeoff-node tradeoff-security">Security</span><span className="tradeoff-node tradeoff-reliability">Reliability</span>
            <span className="tradeoff-node tradeoff-latency">Latency</span><span className="tradeoff-node tradeoff-cost">Cost</span>
          </div>
        </div>
        <div className="perspective-panel perspective-panel-team" data-perspective="team">
          <p className="perspective-title">Keep the work connected</p>
          <div className="coordination-map">
            <svg viewBox="0 0 360 180" preserveAspectRatio="none" fill="none"><path className="perspective-trace" pathLength="1" d="M90 24 180 90 270 24M60 156 180 90 300 156M180 90v66" /></svg>
            <span className="coordination-node coordination-sales">Sales</span>
            <span className="coordination-node coordination-clients">Clients</span>
            <span className="coordination-center">Clear priorities</span>
            <span className="coordination-node coordination-design">Design</span>
            <span className="coordination-node coordination-development">Development</span>
            <span className="coordination-node coordination-support">Support</span>
          </div>
        </div>
      </div>
      <div className="perspective-notes" data-appear="fade">
        {perspectives.map(({ id, detail }) => <p id={`perspective-${id}`} data-perspective={id} key={id}>{detail}</p>)}
      </div>
      <div className="perspective-playback" data-appear="fade"><button type="button" onClick={() => setPlaying(current => !current)} aria-label={playing ? 'Pause perspective animation' : 'Resume perspective animation'}>{playing ? 'Pause' : 'Resume'}</button></div>
    </div>
  );
}

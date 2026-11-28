'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { StackDiagram } from './EngineeringDiagrams';

const SWITCH_DELAY = 6500;

export function CapabilityExplorer() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  const restart = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let hovered = root.matches(':hover');
    let focused = root.contains(document.activeElement);
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      clearTimeout(timer);
      const running = autoPlay && inView && !document.hidden && !motion.matches && !hovered && !focused;
      root.dataset.autoRunning = String(running);
      if (!running) return;
      timer = setTimeout(() => {
        setActive(current => (current + 1) % profile.capabilities.length);
        schedule();
      }, SWITCH_DELAY);
    };
    const enter = (event: PointerEvent) => { if (event.pointerType !== 'touch') { hovered = true; schedule(); } };
    const leave = () => { hovered = false; schedule(); };
    const focusIn = () => { focused = true; schedule(); };
    const focusOut = (event: FocusEvent) => { focused = root.contains(event.relatedTarget as Node | null); schedule(); };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .2;
      schedule();
    }, { threshold: [0, .2] });
    observer.observe(root.querySelector('.capability-art') ?? root);
    root.addEventListener('pointerenter', enter);
    root.addEventListener('pointerleave', leave);
    root.addEventListener('focusin', focusIn);
    root.addEventListener('focusout', focusOut);
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', schedule);
    restart.current = schedule;
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      root.removeEventListener('pointerenter', enter);
      root.removeEventListener('pointerleave', leave);
      root.removeEventListener('focusin', focusIn);
      root.removeEventListener('focusout', focusOut);
      document.removeEventListener('visibilitychange', schedule);
      motion.removeEventListener('change', schedule);
      restart.current = null;
      delete root.dataset.autoRunning;
    };
  }, [autoPlay]);

  return (
    <div className="capability-explorer" ref={host}>
      <fieldset className="capability-selector">
        <legend className="sr-only">Choose an engineering layer</legend>
        <div className="capability-options">
          {profile.capabilities.map((group, index) => (
            <label key={group.label}>
              <input type="radio" name="capability" value={index} checked={active === index}
                onChange={() => { setActive(index); restart.current?.(); }}
                aria-controls={`capability-detail-${index} stack-walkthrough`} />
              <span className="capability-label">{group.label}</span>
              <span className="capability-anchor">{group.anchor}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="capability-art" data-layer={active}>
        <StackDiagram active={active} />
      </div>
      <div className="capability-details">
        {profile.capabilities.map((group, index) => (
          <div className="capability-detail" id={`capability-detail-${index}`} key={group.label}
            data-active={active === index} aria-hidden={active !== index}>
            <p>{group.description}</p>
            <ul aria-label={`${group.label}: selected tools and practices`}>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="capability-playback">
        <button type="button" onClick={() => setAutoPlay(current => !current)}>
          {autoPlay ? 'Pause auto-switch' : 'Resume auto-switch'}
        </button>
      </div>
      <noscript>
        <style>{`.capability-explorer { display: block; } .capability-selector, .capability-art, .capability-details, .capability-playback { display: none; }`}</style>
        <div className="capability-static">
          {profile.capabilities.map(group => (
            <article key={group.label}>
              <h3>{group.label}</h3><p>{group.description}</p>
              <p>{group.tools.join(' · ')}</p>
            </article>
          ))}
        </div>
      </noscript>
    </div>
  );
}

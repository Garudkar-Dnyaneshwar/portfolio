'use client';

import { portfolioPath } from '@/lib/portfolio-path';
import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { mountPortraitMosaic } from '@/lib/portraitMosaic';
import styles from './HeroPortrait.module.css';

function subscribeToPortraitMode(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-palette'] });
  return () => observer.disconnect();
}

function usesPrintPortrait() {
  return document.documentElement.dataset.palette !== 'normal';
}

export function HeroPortrait() {
  const printed = useSyncExternalStore(subscribeToPortraitMode, usesPrintPortrait, () => false);
  return <Portrait key={printed ? 'print' : 'normal'} printed={printed} />;
}

function Portrait({ printed }: { printed: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flightRef = useRef<HTMLCanvasElement>(null);
  const mosaic = useRef<ReturnType<typeof mountPortraitMosaic>>(undefined);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [stage, setStage] = useState<'photo' | 'active' | 'complete' | 'returning'>('photo');
  const returning = stage === 'returning';
  const hasMosaic = stage === 'active' || stage === 'complete';

  useEffect(() => () => mosaic.current?.dispose(), []);

  function togglePortrait(event: MouseEvent<HTMLButtonElement>) {
    const canvas = canvasRef.current;
    const flight = flightRef.current;
    if (!image || !canvas || !flight || returning) return;
    const button = event.currentTarget;
    const origin = {
      x: (button.offsetLeft + button.offsetWidth / 2) / canvas.clientWidth,
      y: (button.offsetTop + button.offsetHeight / 2) / canvas.clientHeight,
    };

    if (hasMosaic && mosaic.current) {
      setStage('returning');
      mosaic.current.returnToPhoto(origin, () => {
        mosaic.current?.dispose();
        mosaic.current = undefined;
        setStage('photo');
      });
      return;
    }

    mosaic.current?.dispose();
    mosaic.current = mountPortraitMosaic(canvas, flight, image, origin, () => setStage('complete'));
    if (!mosaic.current) {
      setImage(null);
      setStage('photo');
      return;
    }
    setStage('active');
  }

  return (
    <div className={styles.portrait} data-portrait-reveal={stage}>
      <div className={styles.photo}>
        <Image
          src={portfolioPath(printed ? '/images/dnyaneshwar-riso-drum.webp' : '/images/dnyaneshwar-cutout-v3.webp')}
          width={1100}
          height={1100}
          preload
          sizes="(max-width: 800px) min(calc(94vw - 16px), calc(100vw - 56px), 544px), (max-width: 1100px) 40vw, 408px"
          alt="Portrait of Dnyaneshwar Garudkar, wearing glasses and a dark hoodie."
          onLoad={event => setImage(event.currentTarget)}
        />
      </div>
      <canvas className={styles.mosaic} ref={canvasRef} aria-hidden="true" />
      <canvas className={styles.flight} ref={flightRef} aria-hidden="true" />
      {image && (
        <button
          type="button"
          className={styles.portraitControl}
          aria-label={returning ? 'Returning to photo' : hasMosaic ? 'Pause portrait reveal and show photo' : 'Play portrait reveal'}
          aria-disabled={returning || undefined}
          onClick={togglePortrait}
        >
          <span className={styles.controlGlyph} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d={hasMosaic || returning ? 'M7 5h3v14H7zm7 0h3v14h-3z' : 'M8 5v14l11-7z'} />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

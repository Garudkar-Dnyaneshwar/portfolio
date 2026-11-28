import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { PortfolioMark } from '@/components/PortfolioMark';
import { identityFont } from '@/lib/identity-font';
import { profile } from '@/content/profile';

export const dynamic = 'force-static';
const size = { width: 1200, height: 630 };
const ink = '#f0f6f7';
const accent = '#76ded6';

export async function GET() {
  const [font, portrait] = await Promise.all([
    identityFont(),
    readFile(join(process.cwd(), 'assets/identity/og-portrait.png')),
  ]);

  return new ImageResponse(
    <div style={{
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      height: '100%',
      padding: '58px 72px',
      background: '#0a1823',
      color: ink,
      fontFamily: 'Inter',
      fontWeight: 600,
    }}>
      <PortfolioMark size={60} ink={ink} accent={accent} />
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 41, width: 570 }}>
        <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -4 }}>{profile.name}</div>
        <div style={{ fontSize: 39, color: accent, marginTop: 23 }}>{profile.role}</div>
        <div style={{ fontSize: 39, lineHeight: 1.16, color: '#bfd1da', width: 512, marginTop: 32 }}>
          {profile.sharingHeadline}
        </div>
      </div>
      <div style={{
        position: 'absolute',
        display: 'flex',
        right: 60,
        top: 50,
        width: 466,
        height: 526,
      }}>
        <svg width="466" height="526" viewBox="0 0 466 526" aria-hidden="true">
          <defs>
            <pattern id="portrait-dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
              <circle cx="2" cy="2" r="1.05" fill="#719b9d" opacity=".46" />
              <circle cx="6.5" cy="6.5" r=".75" fill="#719b9d" opacity=".30" />
            </pattern>
          </defs>
          <path d="M19 75 405 22 461 468 81 523Z" fill="#23444d" />
          <path d="M19 75 405 22 461 468 81 523Z" fill="url(#portrait-dots)" />
          <path d="M44 8 461 35 418 521 9 446Z" fill="none" stroke="#52767f" strokeWidth="1.4" />
          <path d="M42 35 44 8 72 10 M433 33 461 35 459 63 M420 493 418 521 390 516 M37 451 9 446 11 418"
            fill="none" stroke={accent} strokeWidth="3" />
        </svg>
        {/* ImageResponse embeds the local PNG in the generated card. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/png;base64,${portrait.toString('base64')}`} width={528} height={528} style={{
          position: 'absolute',
          right: 8,
          bottom: 0,
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
        }} />
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Inter', data: font, weight: 600, style: 'normal' }] },
  );
}

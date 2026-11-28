import { ImageResponse } from 'next/og';
import { identityFont } from '@/lib/identity-font';
import { profile } from '@/content/profile';

export const alt = `${profile.name}, ${profile.role}. ${profile.focus.join(' ')} ${profile.location}.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function SharingImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '60px 68px', background: '#050506', color: '#f0f0f0', fontFamily: 'Inter', fontWeight: 600 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 30 }}>
        <span>DG</span><span style={{ width: 64, height: 3, background: '#8fbe8e' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 84 }}>
        <div style={{ fontSize: 58, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ fontSize: 44, marginTop: 16 }}>{profile.role}</div>
        <div style={{ fontSize: 30, color: '#dca283', marginTop: 30 }}>{profile.focus.join(' ')}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', fontSize: 23, color: '#a6aaad' }}>
        <span>{profile.employer}</span><span>{profile.location}</span>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Inter', data: await identityFont(), weight: 600, style: 'normal' }] },
  );
}

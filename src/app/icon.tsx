import { ImageResponse } from 'next/og';
import { identityFont } from '@/lib/identity-font';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default async function Icon() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#050506', color: '#f0f0f0', fontFamily: 'Inter', fontSize: 29, fontWeight: 600, borderBottom: '5px solid #8fbe8e' }}>DG</div>,
    { ...size, fonts: [{ name: 'Inter', data: await identityFont(), weight: 600, style: 'normal' }] },
  );
}

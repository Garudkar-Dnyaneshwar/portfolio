import { ImageResponse } from 'next/og';
import { PortfolioMark } from '@/components/PortfolioMark';
import { identityFont } from '@/lib/identity-font';

export const dynamic = 'force-static';
const size = { width: 64, height: 64 };

export async function GET() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter' }}>
      <PortfolioMark size={60} ink="#557b9e" accent="#128c8a" />
    </div>,
    { ...size, fonts: [{ name: 'Inter', data: await identityFont(), weight: 600, style: 'normal' }] },
  );
}

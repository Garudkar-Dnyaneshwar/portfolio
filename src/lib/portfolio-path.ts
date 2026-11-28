const basePath = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH ?? '';

export function portfolioPath(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? `${basePath}${path}` : path;
}

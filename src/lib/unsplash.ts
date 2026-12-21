const RESPONSIVE_WIDTHS = [640, 768, 1024, 1536, 1920];

// Images uploaded through the editor are plain site paths (/uploads/...), which
// have no resizing service behind them and are served as they are.
const isUnsplash = (url: string) => url.startsWith('https://images.unsplash.com/');

function withWidth(url: string, width: number): string {
  const variant = new URL(url);
  variant.searchParams.set('w', String(width));
  variant.searchParams.set('auto', 'format');
  return variant.toString();
}

export function unsplashSrcSet(
  url: string,
  widths: number[] = RESPONSIVE_WIDTHS
): string | undefined {
  if (!isUnsplash(url)) return undefined;
  return widths.map((width) => `${withWidth(url, width)} ${width}w`).join(', ');
}

export function unsplashSrc(url: string, width = 1920): string {
  return isUnsplash(url) ? withWidth(url, width) : url;
}

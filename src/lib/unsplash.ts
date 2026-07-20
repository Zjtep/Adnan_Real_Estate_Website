const RESPONSIVE_WIDTHS = [640, 768, 1024, 1536, 1920];

function withWidth(url: string, width: number): string {
  const variant = new URL(url);
  variant.searchParams.set('w', String(width));
  variant.searchParams.set('auto', 'format');
  return variant.toString();
}

export function unsplashSrcSet(url: string, widths: number[] = RESPONSIVE_WIDTHS): string {
  return widths.map((width) => `${withWidth(url, width)} ${width}w`).join(', ');
}

export function unsplashSrc(url: string, width = 1920): string {
  return withWidth(url, width);
}

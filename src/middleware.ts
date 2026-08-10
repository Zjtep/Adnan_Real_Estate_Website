import type {MiddlewareHandler} from 'astro';

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://*.jotform.com https://*.jotfor.ms https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.jotform.com https://*.jotfor.ms; font-src 'self' https://fonts.gstatic.com data: https://*.jotform.com https://*.jotfor.ms; img-src 'self' data: https://images.unsplash.com https://lh3.googleusercontent.com https://i.ytimg.com https://*.jotform.com https://*.jotfor.ms https://www.google-analytics.com https://*.google-analytics.com; connect-src 'self' https://*.jotform.com https://*.jotfor.ms https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-src https://www.google.com https://www.youtube-nocookie.com https://*.jotform.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
};

export const onRequest: MiddlewareHandler = async (ctx, next) => {
  const {request} = ctx;
  const url = new URL(request.url);

  if (import.meta.env.DEV && url.pathname === '/-wf/ready') {
    const resHeaders = new Headers({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });

    return new Response(JSON.stringify({ready: true}), {
      headers: resHeaders,
    });
  }

  const response = await next();
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
};

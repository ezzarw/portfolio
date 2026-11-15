interface PagesContext {
  request: Request & { cf?: { country?: string } };
  next: () => Promise<Response>;
}

declare class HTMLRewriter {
  on(
    selector: string,
    handlers: { element(element: { setAttribute(name: string, value: string): void }): void }
  ): HTMLRewriter;
  transform(response: Response): Response;
}

/**
 * Cloudflare Pages Edge Middleware:
 * Reads CF-IPCountry at the edge (0ms extra network hop) and stamps
 * `data-edge-lang="id|en"` onto <html> so international visitors get English
 * and Indonesian visitors get Bahasa Indonesia before first paint.
 */
export const onRequest = async (context: PagesContext): Promise<Response> => {
  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('text/html')) {
    return response;
  }

  const country = (
    context.request.cf?.country ||
    context.request.headers.get('CF-IPCountry') ||
    ''
  ).toUpperCase();

  if (!country) {
    return response;
  }

  const edgeLang = country === 'ID' ? 'id' : 'en';

  return new HTMLRewriter()
    .on('html', {
      element(el) {
        el.setAttribute('data-edge-lang', edgeLang);
        el.setAttribute('lang', edgeLang);
      },
    })
    .transform(response);
};

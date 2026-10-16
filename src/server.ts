import handler from '@tanstack/react-start/server-entry';
import { renderErrorPage } from './lib/error-page';

const fetch: typeof handler.fetch = async (...args) => {
  try {
    const response = await handler.fetch(...args);
    const reviewResponse = new Response(response.body, response);
    reviewResponse.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return reviewResponse;
  } catch (error) {
    console.error(JSON.stringify({ event: 'ssr_failure', message: error instanceof Error ? error.message : 'Unexpected rendering error' }));
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  }
};

export default { fetch };

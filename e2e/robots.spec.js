import { expect, test } from '@playwright/test';
import { VALID_PAGES } from '../src/routing.js';

test('/robots.txt is a plain-text robots file', async ({ request }) => {
  const response = await request.get('/robots.txt');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/plain');

  const body = await response.text();
  expect(body).toMatch(/^User-agent: \*$/m);
  expect(body).toMatch(/^Allow: \/$/m);
  expect(body).toContain('Sitemap: https://varunkumar.dev/sitemap.xml\n');
  expect(body).toContain(
    'Sitemap: https://varunkumar.dev/writing/sitemap-index.xml'
  );
});

test('/sitemap.xml lists every main site page', async ({ request }) => {
  const response = await request.get('/sitemap.xml');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('xml');

  const body = await response.text();
  const urls = [...body.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(urls).toEqual(
    [...VALID_PAGES].map(
      (page) => `https://varunkumar.dev/${page === 'home' ? '' : page}`
    )
  );
});

/// <reference types="vitest" />
import sitemap from '@/app/sitemap';
import { instructors } from '@/content/instructors';

describe('sitemap', () => {
  it('lists every public page with an absolute URL', () => {
    const urls = sitemap().map((entry) => entry.url);
    const pages = [
      '/',
      '/unterricht',
      '/wochenkurse',
      '/veranstaltungen',
      '/veranstaltungen/klein-montmartre',
      '/raeumlichkeiten',
      '/verein',
      '/kontakt',
      '/impressum',
      '/datenschutz',
    ].map((path) => `https://salon77.de${path}`);
    for (const page of pages) expect(urls).toContain(page);
    expect(urls).toHaveLength(pages.length + instructors.length);
    expect(urls).toContain('https://salon77.de/dozenten/andrea-kneis');
  });

  it('leaves out the /dozenten redirect and the placeholder page', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).not.toContain('https://salon77.de/dozenten');
    expect(urls).not.toContain('https://salon77.de/uebersicht');
  });

  it('leaves out the registration form', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith('/anmelden'))).toBe(false);
  });
});

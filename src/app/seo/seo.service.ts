import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { HOME_TITLE, INSTITUTE_NAME, PRERENDER_PATHS, PUBLIC_SEO, SITE_ORIGIN } from './site-seo';

const HOME_URL = SITE_ORIGIN + '/';
const INSTITUTE_ID = HOME_URL + '#instituto';
const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': HOME_URL + '#sitio',
      url: HOME_URL,
      name: INSTITUTE_NAME,
      alternateName: ['IEST Tiozihuatl', 'IEST'],
      inLanguage: 'es-MX',
      publisher: { '@id': INSTITUTE_ID },
    },
    {
      '@type': 'CollegeOrUniversity',
      '@id': INSTITUTE_ID,
      name: INSTITUTE_NAME,
      alternateName: 'IEST',
      url: HOME_URL,
      logo: SITE_ORIGIN + '/offline/logo.png',
      address: { '@type': 'PostalAddress', addressLocality: 'Huejutla de Reyes', addressRegion: 'Hidalgo', addressCountry: 'MX' },
    },
  ],
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private path = '/';

  updateRoute(url: string): void {
    const pathname = url.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/';
    this.path = pathname === '/inicio' ? '/' : pathname;
    this.updateStructuredData();
    const page = Object.hasOwn(PUBLIC_SEO, this.path)
      ? PUBLIC_SEO[this.path as keyof typeof PUBLIC_SEO]
      : null;

    if (page) {
      this.publish(page.title, page.description, this.path);
    } else if (/^\/(noticias|eventos)\/[1-9]\d*$/.test(this.path)) {
      this.clearPage(this.path.startsWith('/noticias') ? PUBLIC_SEO['/noticias'].title : PUBLIC_SEO['/eventos'].title, false);
    } else {
      this.clearPage(HOME_TITLE, true);
    }
  }

  publishDetail(section: 'noticias' | 'eventos', id: number, title: string, summary?: string): void {
    const path = `/${section}/${id}`;
    if (path !== this.path || !title?.trim()) return;
    const description = summary?.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155);
    this.publish(`${title.trim()} | IEST Tiozihuatl`, description || PUBLIC_SEO[`/${section}`].description, path);
  }

  excludeDetail(section: 'noticias' | 'eventos', id: string | null): void {
    if (this.path === `/${section}/${id}`) this.clearPage(this.title.getTitle(), true);
  }

  private publish(title: string, description: string, path: string): void {
    const canonicalPath = (PRERENDER_PATHS as readonly string[]).includes(path) && path !== '/' ? path + '/' : path;
    const canonical = new URL(canonicalPath, SITE_ORIGIN).href;
    this.title.setTitle(title);
    this.meta.removeTag('name="robots"');
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:site_name', content: INSTITUTE_NAME });

    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);
  }

  private updateStructuredData(): void {
    const existing = this.document.head.querySelector('#iest-institution-schema');
    if (this.path !== '/') {
      existing?.remove();
      return;
    }
    if (existing) return;
    const data = this.document.createElement('script');
    data.id = 'iest-institution-schema';
    data.type = 'application/ld+json';
    data.textContent = JSON.stringify(homeStructuredData);
    this.document.head.appendChild(data);
  }

  private clearPage(title: string, noIndex: boolean): void {
    this.title.setTitle(title);
    this.document.head.querySelector('link[rel="canonical"]')?.remove();
    this.meta.removeTag('name="description"');
    for (const property of ['og:title', 'og:description', 'og:url', 'og:site_name']) {
      this.meta.removeTag(`property="${property}"`);
    }
    if (noIndex) this.meta.updateTag({ name: 'robots', content: 'noindex' });
    else this.meta.removeTag('name="robots"');
  }
}

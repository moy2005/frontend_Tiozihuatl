import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRERENDER_PATHS } from './seo/site-seo';

export const serverRoutes: ServerRoute[] = [
  ...PRERENDER_PATHS.map<ServerRoute>(path => ({ path: path.slice(1), renderMode: RenderMode.Prerender })),
  { path: 'error-404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];

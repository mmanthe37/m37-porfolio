import { nav, path, projects, projectPage } from '../lib/site';
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const paths = [path(), ...nav.map(item => path(item.route)), ...projects.map(project => projectPage(project.slug))];
  const urls = paths.map(address => `<url><loc>${new URL(address, site).href}</loc></url>`);

  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
};

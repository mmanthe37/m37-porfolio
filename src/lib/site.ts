import profile from '../../content/profile.json';
import projects from '../../content/projects.json';

export { profile, projects };
export function path(part = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + part.replace(/^\/+/, '');
}
export const resume = path(profile.resume_file.replace(/^public\//, ''));
export const nav = [
  { label: 'Experience', route: 'experience/', section: 'Experience' },
  { label: 'Projects', route: 'projects/', section: 'Projects' },
  { label: 'Education', route: 'research/', section: 'Research' },
  { label: 'Contact', route: 'contact/', section: 'Contact' },
];
export const projectPage = (slug: string) => path('projects/' + slug + '/');

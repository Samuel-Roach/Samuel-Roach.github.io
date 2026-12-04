import homeModule from '../../content/home.md';
import contactModule from '../../content/contact.md';

const careerModules = import.meta.glob('/content/career/*.md', { eager: true });
const projectModules = import.meta.glob('/content/projects/*.md', { eager: true });
const reviewModules = import.meta.glob('/content/reviews/*.md', { eager: true });

export const home = homeModule;
export const contact = contactModule;

function toArray(modules) {
  return Object.values(modules).map((m) => m.default);
}

export const career = toArray(careerModules).sort((a, b) => {
  const aPresent = a.end === 'present';
  const bPresent = b.end === 'present';
  if (aPresent !== bPresent) return aPresent ? -1 : 1;
  return (b.start || '').localeCompare(a.start || '');
});

export const projects = toArray(projectModules).sort(
  (a, b) => (a.order ?? 0) - (b.order ?? 0)
);

export const reviews = toArray(reviewModules).sort((a, b) =>
  (b.date || '').localeCompare(a.date || '')
);

export function getReviewBySlug(slug) {
  return reviews.find((r) => r.slug === slug);
}

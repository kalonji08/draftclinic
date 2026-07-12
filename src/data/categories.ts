export interface Category {
  slug: string;
  name: string;
  description: string;
  color: string;
}

export const categories: Category[] = [
  {
    slug: 'studying',
    name: 'Studying',
    description: 'Enhance your learning and retention',
    color: '#5B7FBF',
  },
  {
    slug: 'writing',
    name: 'Writing',
    description: 'Improve your writing across formats',
    color: '#4E9A7D',
  },
  {
    slug: 'coding',
    name: 'Coding',
    description: 'Level up your development workflow',
    color: '#8B6CB5',
  },
  {
    slug: 'productivity',
    name: 'Productivity',
    description: 'Work smarter and stay organized',
    color: '#C4956A',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

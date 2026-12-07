import { getCollection } from 'astro:content';

export async function getCaseStudies() {
  const items = await getCollection('case-studies');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getExperience() {
  const items = await getCollection('experience');
  return items.sort((a, b) => a.data.order - b.data.order);
}

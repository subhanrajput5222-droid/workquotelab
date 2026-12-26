import type { GuideArticle, GuideCategoryId } from '../lib/types';
import { GUIDES_PART_1 } from './guides-part1';
import { GUIDES_PART_2 } from './guides-part2';
import { GUIDES_PART_3 } from './guides-part3';

export const ALL_GUIDES: GuideArticle[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  ...GUIDES_PART_3,
];

export const GUIDES_BY_SLUG: Record<string, GuideArticle> = Object.fromEntries(
  ALL_GUIDES.map((g) => [g.slug, g])
);

export function getGuidesByCategory(category: GuideCategoryId): GuideArticle[] {
  return ALL_GUIDES.filter((g) => g.category === category);
}

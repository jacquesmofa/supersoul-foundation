import data from '../content/programs.json';

export type Program = {
  slug: string; number: string; tag: string; name: string; icon: string; short: string; lead: string;
  image: string; imageAlt: string; imagePosition?: string; story: string[]; points: { t: string; d: string }[];
  help: string[]; gallery: { src: string; alt: string }[]; safety?: boolean; campaign?: boolean;
};
export const programs = data.programs as Program[];
export const programBySlug = (slug?: string) => programs.find((p) => p.slug === slug);

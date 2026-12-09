import { load } from 'js-yaml';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import raw from '../../content/site.yaml?raw';

/** All home-page copy, parsed from content/site.yaml. */
export const site = load(raw);

/** True when a value is a TODO note rather than real content. */
export const isTodo = (value) => typeof value === 'string' && value.trimStart().startsWith('TODO');

/** True once the CV has been added at public/cv.pdf. */
export const cvExists = () => existsSync(join(process.cwd(), 'public', 'cv.pdf'));

/** Internal link that respects the `base` set in astro.config.mjs. */
export const url = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

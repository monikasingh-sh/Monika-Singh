import fs from 'node:fs';
import path from 'node:path';
import { site } from '../data/site';

/** True if a file exists in public/ (checked at build time). */
export const publicFileExists = (urlPath: string) =>
  fs.existsSync(path.join(process.cwd(), 'public', urlPath));

/** Resume buttons only render once public/Monika_Singh_Resume.pdf exists, so the live site never links to a missing file. */
export const hasResume = publicFileExists(site.resume);

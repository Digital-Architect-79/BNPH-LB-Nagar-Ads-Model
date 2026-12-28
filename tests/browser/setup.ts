import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { testNumber } from '../../playwright.config.ts';

/** Builds the second copy of the site, with the Google tag and a WhatsApp number. The first one, dist/, comes from `pnpm build`. */
export default function setup(): void {
  if (!existsSync('dist/index.html')) throw new Error('Run "pnpm build" first.');
  const { status, stdout, stderr } = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', 'dist-tracking'], {
    env: { ...process.env, TRACKING: 'on', TEST_WHATSAPP: testNumber },
    encoding: 'utf8',
  });
  if (status !== 0) throw new Error(`The build with tracking failed.\n${stdout}\n${stderr}`);
}

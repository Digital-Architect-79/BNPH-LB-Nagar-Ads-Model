/**
 * Builds the site and checks what came out.
 *   pnpm build        Preview: no trackers, whatever is still open stays off the page.
 *   pnpm build:live   Live site: refuses to start while the launch check finds anything, then builds with tracking on.
 * On the host every build counts as live unless the host itself calls it a preview, so an unfinished site can't be
 * published by accident.
 */
import { spawnSync } from 'node:child_process';
import { root } from './files.mjs';

const live = process.argv.includes('--live') || Boolean(process.env.VERCEL) && !['preview', 'development'].includes(process.env.VERCEL_ENV ?? '');
const env = { ...process.env, TRACKING: live ? 'on' : 'off' };
if (live) delete env.TEST_WHATSAPP;

const run = (...args) => {
  const { status } = spawnSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' });
  if (status !== 0) process.exit(status ?? 1);
};

console.log(live ? 'Live build: tracking on, launch check first.' : 'Preview build: tracking off.');
if (live) run('scripts/check-launch.mjs');
run('node_modules/astro/bin/astro.mjs', 'build');
run('scripts/check-wording.mjs');
run('scripts/check-site.mjs');

/**
 * Builds the site and checks what came out.
 *   pnpm build        Preview: no trackers, whatever is still open stays off the page.
 *   pnpm build:live   Live site: refuses to start while the launch check finds anything, then builds with tracking on.
 * A production build on the host always counts as live, so an unfinished site can't be published by accident.
 */
import { spawnSync } from 'node:child_process';
import { root } from './files.mjs';

const live = process.argv.includes('--live') || process.env.VERCEL_ENV === 'production';
const env = { ...process.env, TRACKING: live ? 'on' : 'off' };

const run = (...args) => {
  const { status } = spawnSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' });
  if (status !== 0) process.exit(status ?? 1);
};

console.log(live ? 'Live build: tracking on, launch check first.' : 'Preview build: tracking off.');
if (live) run('scripts/check-launch.mjs');
run('node_modules/astro/bin/astro.mjs', 'build');
run('scripts/check-wording.mjs');
run('scripts/check-site.mjs');

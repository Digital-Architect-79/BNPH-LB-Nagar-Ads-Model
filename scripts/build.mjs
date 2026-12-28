/**
 * Builds the site and checks what came out.
 *   pnpm build           The site as www.bharosahospitals.info publishes it. The Google tag is in it, and runs on that address only.
 *   pnpm build:preview   All tracking off: the Google tag is not even in the files. Vercel previews are built this way.
 *   pnpm build:live      Like `pnpm build`, but refuses to start while the launch check finds anything.
 * On Vercel every build counts as live unless Vercel itself calls it a preview.
 */
import { spawnSync } from 'node:child_process';
import { root } from './files.mjs';

const { VERCEL, VERCEL_ENV } = process.env;
const preview = process.argv.includes('--preview') || ['preview', 'development'].includes(VERCEL_ENV ?? '');
const live = !preview && (process.argv.includes('--live') || Boolean(VERCEL));
const env = { ...process.env, TRACKING: preview ? 'off' : 'on' };
delete env.TEST_WHATSAPP;

const run = (...args) => {
  const { status } = spawnSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' });
  if (status !== 0) process.exit(status ?? 1);
};

console.log(preview ? 'Preview build: all tracking off.' : `Build with the Google tag${live ? ', launch check first' : ''}.`);
if (live) run('scripts/check-launch.mjs');
run('node_modules/astro/bin/astro.mjs', 'build');
run('scripts/check-wording.mjs');
run('scripts/check-site.mjs');

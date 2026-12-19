import { spawnSync } from 'node:child_process'

for (const count of ['0', '1', '3', '6', '12']) {
  for (const args of [
    ['node_modules/astro/bin/astro.mjs', 'build', '--config', 'astro.preview.mjs'],
    ['scripts/qa.mjs', count],
  ]) {
    const result = spawnSync(process.execPath, args, {
      stdio: 'inherit',
      env: { ...process.env, STUDY_COUNT: count },
      windowsHide: true,
    })
    if (result.status !== 0) process.exit(result.status ?? 1)
  }
}

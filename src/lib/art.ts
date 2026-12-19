// Keep project artwork available to both builds, independent of the preview-only public directory.
const assets = import.meta.glob<string>(
  [
    '/src/assets/work/**/*.webp',
    // Keep retired artwork in the workspace, outside the generated release.
    '!/src/assets/work/blocky-shorts/{eggs,ep03,shadow,hatchling,stairs,cover-*}.webp',
    '!/src/assets/work/claudia/{cover,rimworld}-*.webp',
  ],
  {
    eager: true,
    import: 'default',
    query: '?url',
  },
)
export function artURL(path: string) {
  if (!path.startsWith('/work/')) return path
  const url = assets['/src/assets' + path]
  if (!url) throw Error('Missing project artwork ' + path)
  return url
}
export function artWidths(path: string) {
  if (__STUDY__ && !path.startsWith('/work/')) return [480, 768, 960, 1920]
  return [480, 720, 768, 960, 1448, 1920].filter(
    (width) => assets['/src/assets' + path.replace('-960.', '-' + width + '.')],
  )
}

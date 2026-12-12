// All photos are served from the compressed WebP set in /optimized.
// The originals stay in the repo untouched; scripts/optimize-images.mjs rebuilds the set.
const optimizedMap = import.meta.glob('/src/assets/images/optimized/**/*.webp', {
  eager: true,
  query: '?url',
})

function resolve(mod) {
  return typeof mod === 'string' ? mod : mod?.default
}

export function img(path) {
  return resolve(optimizedMap[`/src/assets/images/optimized${path}.webp`]) || path
}

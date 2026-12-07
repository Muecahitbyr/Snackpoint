// The logo (public/logo.jpg, 732 px, 153 KB) in the sizes the pages show it,
// as WebP variants made by scripts/make-icons.mjs. Header and footer show it
// at about 34 px, so the browser loads 5 KB instead of 153 KB.
const VARIANTS = '/logo-96.webp 96w, /logo-192.webp 192w, /logo-400.webp 400w, /logo.jpg 732w';

/** <img> props for the logo at `size` CSS px; other images pass through unchanged. */
export function logoProps(src, size) {
  if (src !== '/logo.jpg') return { src };
  return { src, srcSet: VARIANTS, sizes: typeof size === 'number' ? `${size}px` : size };
}

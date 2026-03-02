/**
 * Resolve caminhos de arquivos que estão dentro da pasta `public/` respeitando o `base`
 * configurado no Vite (ex: `base: './'` para deploy em subpasta/GitHub Pages).
 *
 * Exemplos:
 * - '/images/portfolio-1.jpg' -> `${BASE_URL}images/portfolio-1.jpg`
 * - 'images/portfolio-1.jpg'  -> `${BASE_URL}images/portfolio-1.jpg`
 */
export function resolvePublicUrl(path: string): string {
  if (!path) return '';

  // Remove barra inicial para evitar quebrar quando BASE_URL for './'
  const clean = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL ?? '/';

  // Garante exatamente 1 barra entre base e o caminho
  const baseWithSlash = base.endsWith('/') ? base : `${base}/`;
  return `${baseWithSlash}${clean}`;
}

import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { resolvePublicUrl } from '@/lib/publicUrl';

type SafeImageProps = {
  /** Caminho no formato '/images/x.jpg' ou 'images/x.jpg' */
  src: string;
  alt: string;
  className?: string;
  /** Caminho do placeholder na pasta public */
  fallbackSrc?: string;
  loading?: 'eager' | 'lazy';
};

/**
 * <img> com:
 * - suporte ao `base` do Vite (resolvePublicUrl)
 * - fallback automático (evita "imagem em branco")
 */
export function SafeImage({
  src,
  alt,
  className,
  fallbackSrc = 'images/placeholder.svg',
  loading = 'lazy',
}: SafeImageProps) {
  const resolvedSrc = useMemo(() => resolvePublicUrl(src), [src]);
  const resolvedFallback = useMemo(() => resolvePublicUrl(fallbackSrc), [fallbackSrc]);
  const [currentSrc, setCurrentSrc] = useState(resolvedSrc);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      className={cn(className)}
      onError={() => {
        // Evita loop infinito caso o placeholder também falhe
        if (currentSrc !== resolvedFallback) setCurrentSrc(resolvedFallback);
      }}
    />
  );
}

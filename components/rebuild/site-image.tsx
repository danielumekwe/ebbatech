import { imageSize, srcSetFor } from "@/lib/rebuild/site";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * The original file is always the largest candidate and is never re-encoded or cropped; smaller WebP copies
 * in /assets/resized/ are offered through srcset. width/height come from the asset inventory, which reserves
 * layout space. The hero image (priority) loads first; everything else is lazy.
 */
export default function SiteImage({ src, alt, className, priority, sizes }: Props) {
  const { width, height } = imageSize(src);
  const srcSet = srcSetFor(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- plain <img> so srcset can mix original and resized files
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? (sizes ?? "(max-width: 800px) 100vw, 600px") : undefined}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

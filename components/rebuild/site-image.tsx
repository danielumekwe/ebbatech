import Image from "next/image";
import { imageSize } from "@/lib/rebuild/site";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Original file, never re-encoded or cropped; width/height come from asset-inventory.md. */
export default function SiteImage({ src, alt, className, priority, sizes }: Props) {
  const { width, height } = imageSize(src);
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      unoptimized
    />
  );
}

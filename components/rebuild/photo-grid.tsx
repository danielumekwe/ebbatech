import SiteImage from "./site-image";
import type { Img } from "@/lib/rebuild/pages";

/** Each photo links to the full-size original in a new tab (no lightbox), as on the current site. */
export default function PhotoGrid({ images, columns = 3 }: { images: Img[]; columns?: 3 | 4 }) {
  return (
    <ul className={`photo-grid cols-${columns}`}>
      {images.map((im) => (
        <li key={im.src}>
          <figure className="photo-card">
            <a href={im.src} target="_blank" rel="noopener noreferrer" className="photo-frame">
              <SiteImage src={im.src} alt={im.alt} sizes="(max-width: 570px) 50vw, (max-width: 1020px) 33vw, 320px" />
            </a>
            <figcaption>{im.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

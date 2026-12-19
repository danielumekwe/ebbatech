import Link from "next/link";
import SiteImage from "./site-image";
import type { Img } from "@/lib/rebuild/pages";

type Props = {
  h1: string;
  intro: string;
  cta: string;
  ctaHref: string;
  image?: Img;
  children?: React.ReactNode; // right-hand card when there is no image
};

/** Green inner-page hero (the original .solution-hero). */
export default function HeroBand({ h1, intro, cta, ctaHref, image, children }: Props) {
  return (
    <section className="solution-hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>{h1}</h1>
          <p className="lead">{intro}</p>
          <Link href={ctaHref} className="btn btn-orange">
            {cta}
          </Link>
        </div>
        {image && (
          <figure className="hero-figure">
            <SiteImage src={image.src} alt={image.alt} priority sizes="(max-width: 1020px) 100vw, 600px" />
            <figcaption className="caption-chip">{image.caption}</figcaption>
          </figure>
        )}
        {children}
      </div>
    </section>
  );
}

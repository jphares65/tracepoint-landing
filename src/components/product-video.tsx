type ProductVideoProps = {
  eyebrow: string;
  title: string;
  description: string;
  videoSrc?: string;
  posterSrc?: string;
};

/** Shared, accessible media section for approved overview and module videos. */
export function ProductVideo({
  eyebrow,
  title,
  description,
  videoSrc,
  posterSrc,
}: ProductVideoProps) {
  if (!videoSrc) return null;

  return (
    <section className="product-video-section" aria-labelledby="product-video-title">
      <div className="section-shell product-video-grid">
        <div>
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" />{eyebrow}</p>
          <h2 id="product-video-title">{title}</h2>
          <p>{description}</p>
        </div>
        <video controls preload="metadata" poster={posterSrc} aria-label={title}>
          <source src={videoSrc} />
          Your browser does not support embedded video.
        </video>
      </div>
    </section>
  );
}

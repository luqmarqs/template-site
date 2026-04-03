function PageHero({ title, subtitle, image, imageMobile, ctaLabel, onPrimaryCta, onShare }) {
  return (
    <section className="page-hero">
      {image && (
        <picture>
          {imageMobile ? <source media="(max-width: 768px)" srcSet={imageMobile} /> : null}
          <img src={image} alt={title} className="page-hero-image" />
        </picture>
      )}

      <div className="page-hero-overlay">
        <div className="container">
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div className="hero-cta-row">
            <button type="button" className="button button-primary" onClick={onPrimaryCta}>
              {ctaLabel}
            </button>
            <button type="button" className="button button-whatsapp" onClick={onShare}>
              Compartilhar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PageHero

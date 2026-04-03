import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CampaignForm from '../components/CampaignForm'
import PageHero from '../components/PageHero'
import SocialProofSection from '../components/SocialProofSection'
import landingConfig from '../config/landingConfig'
import { shareOnWhatsApp } from '../utils/share'

function Home({ onOpenPrivacy }) {
  const [supportersCount, setSupportersCount] = useState(
    landingConfig.socialProof.liveCounter.initialValue,
  )
  const [target, setTarget] = useState(null)

  useEffect(() => {
    let frame

    function animate() {
      setSupportersCount((current) => {
        if (target !== null) {
          if (current >= target) {
            return target
          }

          return current + Math.ceil((target - current) / 20)
        }

        return current + 1
      })

      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [target])

  useEffect(() => {
    fetch(landingConfig.socialProof.liveCounter.sourceUrl)
      .then((response) => response.json())
      .then((data) => setTarget(Number(data.assinaturas) || supportersCount))
      .catch(() => setTarget(supportersCount + 500))
  }, [supportersCount])

  function scrollToCapture() {
    document.getElementById('captacao')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleShare() {
    shareOnWhatsApp(landingConfig.share.whatsappText)
  }

  return (
    <>
      <PageHero
        title={landingConfig.home.hero.title}
        subtitle={`${landingConfig.home.hero.headline} ${landingConfig.home.hero.subheadline}`}
        image={landingConfig.assets.heroImage}
        imageMobile={landingConfig.assets.heroImageMobile}
        ctaLabel={landingConfig.home.hero.primaryCta}
        onPrimaryCta={scrollToCapture}
        onShare={handleShare}
      />

      <section className="section">
        <div className="container split-content">
          <article>
            <h2>{landingConfig.home.contentSection.title}</h2>
            <p>{landingConfig.home.contentSection.text}</p>
          </article>
          <img src={landingConfig.assets.contentImage} alt={landingConfig.home.hero.title} />
        </div>
      </section>

      <SocialProofSection
        counter={supportersCount}
        indicators={landingConfig.socialProof.indicators}
        testimonials={landingConfig.socialProof.testimonials}
        photos={landingConfig.assets.socialPhotos}
      />

      <section className="section">
        <div className="container thematic-list">
          <h2>Landings tematicas reutilizaveis</h2>
          <div className="card-grid">
            {landingConfig.thematicLandings.map((item) => (
              <article key={item.slug} className="info-card">
                <span className="thematic-chip">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to={`/temas/${item.slug}`} className="button button-primary">
                  Ver landing
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CampaignForm
        mode="full"
        formConfig={landingConfig.forms}
        source="landing-principal"
        page="home"
        submitLabel="Enviar e participar"
        onShare={handleShare}
        onOpenPrivacy={onOpenPrivacy}
      />
    </>
  )
}

export default Home
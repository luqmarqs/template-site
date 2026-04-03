import { Navigate, useParams } from 'react-router-dom'
import CampaignForm from '../components/CampaignForm'
import landingConfig from '../config/landingConfig'
import { shareOnWhatsApp } from '../utils/share'

function Tema({ onOpenPrivacy }) {
  const { slug } = useParams()
  const campaign = landingConfig.thematicLandings.find((item) => item.slug === slug)

  if (!campaign) {
    return <Navigate to="/" replace />
  }

  return (
    <section className="section">
      <div className="container thematic-layout">
        <article className="thematic-panel">
          <span className="thematic-chip">{campaign.type}</span>
          <h1>{campaign.title}</h1>
          <p>{campaign.description}</p>
          <button
            type="button"
            className="button button-whatsapp"
            onClick={() => shareOnWhatsApp(landingConfig.share.whatsappText)}
          >
            Compartilhar no WhatsApp
          </button>
        </article>

        <CampaignForm
          mode="simplified"
          formConfig={landingConfig.forms}
          source={campaign.type}
          page={campaign.slug}
          submitLabel={campaign.ctaLabel}
          onShare={() => shareOnWhatsApp(landingConfig.share.whatsappText)}
          onOpenPrivacy={onOpenPrivacy}
        />
      </div>
    </section>
  )
}

export default Tema

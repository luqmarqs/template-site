import EventsSection from '../components/EventsSection'
import CampaignForm from '../components/CampaignForm'
import landingConfig from '../config/landingConfig'
import { shareOnWhatsApp } from '../utils/share'

function Eventos({ onOpenPrivacy }) {
  return (
    <>
      <EventsSection
        {...landingConfig.eventsPage}
        onAction={() => shareOnWhatsApp(landingConfig.share.whatsappText)}
      />

      <CampaignForm
        mode="simplified"
        formConfig={landingConfig.forms}
        source="eventos"
        page="eventos"
        submitLabel="Receber agenda completa"
        onShare={() => shareOnWhatsApp(landingConfig.share.whatsappText)}
        onOpenPrivacy={onOpenPrivacy}
      />
    </>
  )
}

export default Eventos

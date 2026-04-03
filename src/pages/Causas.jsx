import ProposalsSection from '../components/ProposalsSection'
import CampaignForm from '../components/CampaignForm'
import landingConfig from '../config/landingConfig'
import { shareOnWhatsApp } from '../utils/share'

function Causas({ onOpenPrivacy }) {
  return (
    <>
      <ProposalsSection {...landingConfig.proposalsPage} />

      <CampaignForm
        mode="simplified"
        formConfig={landingConfig.forms}
        source="causas"
        page="causas"
        submitLabel="Quero apoiar essas causas"
        onShare={() => shareOnWhatsApp(landingConfig.share.whatsappText)}
        onOpenPrivacy={onOpenPrivacy}
      />
    </>
  )
}

export default Causas

import { campaignList } from "@/config/data";
import { Campaign } from "@/items/Campaign";
import { getCampaignById } from "@/lib/AppLib";

const CampaignPage = async ({ params }) => {
  const { id } = await params;
  const campaign = getCampaignById(campaignList, parseInt(id));

  return (
    <div className="w-6xl mx-auto mt-8">
      <Campaign campaign={campaign} />
    </div>
  );
};

export default CampaignPage;

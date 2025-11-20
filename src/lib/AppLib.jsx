export const getCampaignById = (campaignList, campaignId) => {
  for (let i = 0; i < campaignList?.length; i++) {
    const campaign = campaignList[i];
    if (campaign.id === campaignId) {
      console.log(campaign);
      return campaign;
    }
  }
  return null;
};

export const SetErrorList = ({ errorArray = [] }) => {
  return (
    <div>
      {errorArray.map((err) => (
        <ul key={err}>{err}</ul>
      ))}
    </div>
  );
};

export function getRandomInt(min, max) {
  min = Math.ceil(min); // Ensure min is an integer
  max = Math.floor(max); // Ensure max is an integer
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

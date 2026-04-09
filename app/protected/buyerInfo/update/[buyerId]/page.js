import BuyerInfoForm from "./BuyerInfoForm";

export default function newBuyer({ params }) {
  return <BuyerInfoForm buyerId={params.buyerId} />;
}

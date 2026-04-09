import BuyerInfoForm from "./BuyerInfoForm";

export default function newBuyer({ params }) {
  return <BuyerInfoForm email={params.email} buyerId={params.userId} />;
}

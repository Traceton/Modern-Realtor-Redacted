import AddressInfoForm from "./AddressInfoForm";

export default function newBuyer({ params }) {
  return <AddressInfoForm email={params.email} buyerId={params.userId} />;
}

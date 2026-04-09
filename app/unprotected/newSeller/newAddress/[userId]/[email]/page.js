import AddressForm from "./AddressForm";

export default function newBuyer({ params }) {
  return <AddressForm email={params.email} sellerId={params.userId} />;
}

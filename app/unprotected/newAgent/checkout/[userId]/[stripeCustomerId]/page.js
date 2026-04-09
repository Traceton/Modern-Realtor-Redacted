import CheckoutPage from "./CheckoutPage";

export default function checkout({ params }) {
  if (params.userId === undefined || params.stripeCustomerId === undefined) {
    return <h1>Invalid URL</h1>;
  }
  return (
    <CheckoutPage
      stripeCustomerId={params.stripeCustomerId}
      agentId={params.userId}
    />
  );
}

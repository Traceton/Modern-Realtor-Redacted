import AgentInfoForm from "./AgentInfoForm";

export default function newBuyer({ params }) {
  return (
    <AgentInfoForm
      stripeCustomerId={params.stripeCustomerId}
      agentId={params.userId}
    />
  );
}

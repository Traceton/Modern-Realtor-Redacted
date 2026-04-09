"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import ReceivedBasicOffersDashboard from "@/app/components/basicOffers/ReceivedBasicOffersDashboard";
import { useSession } from "next-auth/react";
import React from "react";
import CreateBasicOffer from "./CreateBasicOffer";

export default function BasicMain({ params }) {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });

  if (!session || session.status !== "authenticated") {
    return <LoadingPage />;
  }
  return (
    <div>
      <CreateBasicOffer buyerInfoId={params.buyerInfoId} session={session} />
    </div>
  );
}

"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import React from "react";
import BasicOfferCounter from "./BasicOfferCounter";

export default function CounterOffer({ params }) {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });

  if (!session || session.status !== "authenticated") {
    return <LoadingPage />;
  }
  return (
    <div>
      <BasicOfferCounter session={session} offerId={params.offerId} />
    </div>
  );
}

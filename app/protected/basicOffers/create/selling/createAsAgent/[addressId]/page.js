"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import CreateBasicOffer from "@/app/components/basicOffers/CreateBasicOffer";
import { useSession } from "next-auth/react";
import React from "react";

export default function BasicMain({ params }) {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });

  if (!session || session.status !== "authenticated") {
    return <LoadingPage />;
  }
  return (
    <div>
      <CreateBasicOffer addressId={params.addressId} session={session} />
    </div>
  );
}

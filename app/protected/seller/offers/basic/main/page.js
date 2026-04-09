"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import ReceivedBasicOffersDashboard from "@/app/components/basicOffers/ReceivedBasicOffersDashboard";
import { useSession } from "next-auth/react";
import React from "react";

export default function BasicMain() {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });

  if (!session) {
    return (
      <div>
        <h1>Not Authorized</h1>
      </div>
    );
  }
  if (session.status !== "authenticated") {
    return <LoadingPage />;
  }
  return (
    <div>
      <ReceivedBasicOffersDashboard session={session} />
    </div>
  );
}

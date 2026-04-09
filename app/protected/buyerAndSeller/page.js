"use client";
import LocalAgents from "@/app/protected/agentProfile/[userId]/LocalAgents";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import BuyerAndSellerAgents from "./BuyerAndSellerAgents";
import FirstTimeUserModal from "@/app/components/other/FirstTimeUserModal";

// this is currently the applications main dashboard for the buyer

export default function Buyer() {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });
  const [showFirstTimeModal, setShowFirstTimeModal] = useState(false);
  const [addressId, setAddressId] = useState(null);

  useEffect(() => {
    if (session.data && session.data.user.roleId === 6) {
      const hasSeenWelcomeModal = localStorage.getItem(
        `user_welcome_modal_${session.data.user.id}`
      );

      if (!hasSeenWelcomeModal) {
        // Set localStorage immediately to prevent multiple shows
        localStorage.setItem(
          `user_welcome_modal_${session.data.user.id}`,
          "seen"
        );

        // Fetch user's addresses to get the addressId for redirect
        fetch(
          `/api/protected/addresses/addressBySeller/${session.data.user.id}`
        )
          .then((res) => res.json())
          .then((addressData) => {
            if (addressData.address && addressData.address.length > 0) {
              setAddressId(addressData.address[0].id);
            }
            setShowFirstTimeModal(true);
          })
          .catch((error) => {
            console.error("Error fetching addresses:", error);
            setShowFirstTimeModal(true);
          });
      }
    }
  }, [session.data?.user.id, session.data?.user.roleId]);

  if (!session) {
    return (
      <div>
        <h1>Not Authorized</h1>
      </div>
    );
  }
  return (
    <div>
      <BuyerAndSellerAgents />

      <FirstTimeUserModal
        isOpen={showFirstTimeModal}
        onClose={() => setShowFirstTimeModal(false)}
        userRole={session.data?.user.roleId}
        userId={session.data?.user.id}
        addressId={addressId}
      />
    </div>
  );
}

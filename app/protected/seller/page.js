"use client";
import LocalAgents from "@/app/protected/agentProfile/[userId]/LocalAgents";
// import SellerDashboard from "@/app/components/seller/SellerDashboard";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import FirstTimeUserModal from "@/app/components/other/FirstTimeUserModal";

// this is currently the applications main dashboard for the seller

export default function Seller() {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });
  const [showFirstTimeModal, setShowFirstTimeModal] = useState(false);
  const [addressId, setAddressId] = useState(null);

  useEffect(() => {
    console.log("Seller useEffect - session.data:", session.data);
    if (session.data && session.data.user.roleId === 4) {
      const hasSeenWelcomeModal = localStorage.getItem(
        `user_welcome_modal_${session.data.user.id}`
      );

      console.log(
        "hasSeenWelcomeModal:",
        hasSeenWelcomeModal,
        "userId:",
        session.data.user.id
      );

      if (!hasSeenWelcomeModal) {
        console.log("Setting localStorage and fetching addresses...");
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
            console.log("Address data received:", addressData);
            if (addressData.address && addressData.address.length > 0) {
              console.log("Setting addressId:", addressData.address[0].id);
              setAddressId(addressData.address[0].id);
            }
            console.log("Setting showFirstTimeModal to true");
            setShowFirstTimeModal(true);
          })
          .catch((error) => {
            console.error("Error fetching addresses:", error);
            setShowFirstTimeModal(true);
          });
      }
    }
  }, [session.data?.user.id, session.data?.user.roleId, session.data]);

  if (!session) {
    return (
      <div>
        <h1>Not Authorized</h1>
      </div>
    );
  }
  return (
    <div>
      <LocalAgents />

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

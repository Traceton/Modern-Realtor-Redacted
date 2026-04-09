"use client";
import LocalAgents from "@/app/protected/agentProfile/[userId]/LocalAgents";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import BuyerAgents from "./BuyerAgents";
import FirstTimeUserModal from "@/app/components/other/FirstTimeUserModal";

// this is currently the applications main dashboard for the buyer

export default function Buyer() {
  // check for session here and route to protected page if session exists
  const session = useSession({ required: true });
  const [showFirstTimeModal, setShowFirstTimeModal] = useState(false);

  useEffect(() => {
    if (session.data && session.data.user.roleId === 5) {
      const hasSeenWelcomeModal = localStorage.getItem(
        `user_welcome_modal_${session.data.user.id}`
      );

      if (!hasSeenWelcomeModal) {
        // Set localStorage immediately to prevent multiple shows
        localStorage.setItem(
          `user_welcome_modal_${session.data.user.id}`,
          "seen"
        );
        setShowFirstTimeModal(true);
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
      <BuyerAgents />

      <FirstTimeUserModal
        isOpen={showFirstTimeModal}
        onClose={() => setShowFirstTimeModal(false)}
        userRole={session.data?.user.roleId}
        userId={session.data?.user.id}
      />
    </div>
  );
}

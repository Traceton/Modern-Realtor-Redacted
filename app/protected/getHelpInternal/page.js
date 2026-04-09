"use client";
import { useSession } from "next-auth/react";
import GetHelpInternalForm from "./GetHelpInternalForm";
import LoadingPage from "@/app/components/auth/LoadingPage";

export default function GetHelp() {
  const session = useSession({ required: true });
  if (!session || session.status !== "authenticated") {
    return <LoadingPage />;
  }
  return <GetHelpInternalForm session={session} />;
}

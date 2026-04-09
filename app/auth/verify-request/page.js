"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/20/solid";

export default function VerifyRequest() {
  const [verificationStatus, setVerificationStatus] = useState("checking"); // checking, success, error
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  useEffect(() => {
    // Check authentication status
    if (status === "loading") return; // Still loading

    if (status === "authenticated") {
      setVerificationStatus("success");
      // Redirect after a short delay to show success message
      setTimeout(() => {
        router.push(callbackUrl);
      }, 2000);
    } else if (status === "unauthenticated") {
      // If still unauthenticated after a reasonable time, show error
      setTimeout(() => {
        if (status === "unauthenticated") {
          setVerificationStatus("error");
        }
      }, 5000);
    }
  }, [status, router, callbackUrl]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">TMR</span>
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
          {verificationStatus === "checking" && "Verifying your request..."}
          {verificationStatus === "success" && "Welcome back!"}
          {verificationStatus === "error" && "Verification failed"}
        </h2>

        <p className="mt-2 text-center text-sm text-slate-300">
          {verificationStatus === "checking" &&
            "Please wait while we verify your magic link"}
          {verificationStatus === "success" &&
            "You have been successfully signed in"}
          {verificationStatus === "error" &&
            "We couldn't verify your sign-in request"}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 py-8 px-6 shadow-2xl sm:rounded-2xl">
          {verificationStatus === "checking" && (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-slate-700/50 border border-slate-600/50 mb-4">
                <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Checking your magic link
              </h3>

              <p className="text-sm text-slate-300">
                Please wait while we verify your identity and sign you in.
              </p>
            </div>
          )}

          {verificationStatus === "success" && (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-green-900/20 border border-green-800/50 mb-4">
                <CheckCircleIcon className="h-8 w-8 text-green-400" />
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Successfully signed in!
              </h3>

              <p className="text-sm text-slate-300 mb-6">
                Welcome back
                {session?.user?.firstName ? `, ${session.user.firstName}` : ""}!
                You&apos;ll be redirected to your dashboard shortly.
              </p>

              <button
                onClick={() => router.push(callbackUrl)}
                className="w-full py-3 px-4 border border-transparent rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              >
                Continue to Dashboard
              </button>
            </div>
          )}

          {verificationStatus === "error" && (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-red-900/20 border border-red-800/50 mb-4">
                <ExclamationTriangleIcon className="h-8 w-8 text-red-400" />
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Verification failed
              </h3>

              <p className="text-sm text-slate-300 mb-6">
                The magic link may have expired or already been used. Please try
                signing in again.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => router.push("/auth/signin")}
                  className="w-full py-3 px-4 border border-transparent rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                >
                  Try signing in again
                </button>

                <button
                  onClick={() => router.push("/")}
                  className="w-full py-3 px-4 border border-slate-600 rounded-xl bg-slate-700/50 text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                >
                  Go to Home Page
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">
            {verificationStatus === "error" && (
              <>
                Having trouble?{" "}
                <a
                  href="/unprotected/getHelp"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Contact support
                </a>
              </>
            )}
            {verificationStatus !== "error" &&
              "Secure authentication powered by NextAuth.js"}
          </p>
        </div>
      </div>
    </div>
  );
}

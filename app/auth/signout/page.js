"use client";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  CheckCircleIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/20/solid";

export default function SignOut() {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut({
        redirect: false,
        callbackUrl: "/",
      });
      setSignedOut(true);
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (error) {
      console.error("Sign out error:", error);
      setIsSigningOut(false);
    }
  };

  const handleManualSignOut = () => {
    if (!isSigningOut) {
      handleSignOut();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Image
            src="/logos/full_logo_transparent.png"
            alt="The Modern Realtor"
            width={220}
            height={64}
            className="h-16 w-auto"
          />
        </div>

        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
          {signedOut
            ? "You've been signed out"
            : isSigningOut
            ? "Signing you out..."
            : "Sign Out"}
        </h2>

        <p className="mt-2 text-center text-sm text-slate-300">
          {signedOut
            ? "You have been successfully signed out of your account"
            : isSigningOut
            ? "Please wait while we sign you out securely"
            : "Are you sure you want to sign out of your account?"}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 py-8 px-6 shadow-2xl sm:rounded-2xl">
          {signedOut ? (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-green-900/20 border border-green-800/50 mb-4">
                <CheckCircleIcon className="h-8 w-8 text-green-400" />
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Successfully signed out
              </h3>

              <p className="text-sm text-slate-300 mb-6">
                Thank you for using The Modern Realtor. You&apos;ll be
                redirected to the home page shortly.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => router.push("/")}
                  className="w-full py-3 px-4 border border-slate-600 rounded-xl bg-slate-700/50 text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                >
                  Go to Home Page
                </button>

                <button
                  onClick={() => router.push("/auth/signin")}
                  className="w-full py-3 px-4 border border-transparent rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                >
                  Sign In Again
                </button>
              </div>
            </div>
          ) : isSigningOut ? (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-slate-700/50 border border-slate-600/50 mb-4">
                <div className="animate-spin h-6 w-6 border-2 border-slate-400 border-t-transparent rounded-full"></div>
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Signing out...
              </h3>

              <p className="text-sm text-slate-300">
                Please wait while we securely sign you out of your account.
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-red-900/20 border border-red-800/50 mb-4">
                <ArrowRightOnRectangleIcon className="h-8 w-8 text-red-400" />
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Sign out of your account?
              </h3>

              <p className="text-sm text-slate-300 mb-6">
                {session?.user?.firstName
                  ? `${session.user.firstName}, you`
                  : "You"}{" "}
                will be signed out of The Modern Realtor and redirected to the
                home page.
              </p>

              <div className="space-y-3">
                <button
                  onClick={handleManualSignOut}
                  disabled={isSigningOut}
                  className="w-full py-3 px-4 border border-transparent rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  Yes, sign me out
                </button>

                <button
                  onClick={() => router.back()}
                  className="w-full py-3 px-4 border border-slate-600 rounded-xl bg-slate-700/50 text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {!signedOut && (
          <div className="mt-6 text-center">
            <p className="text-xs text-slate-400">
              Your session will be securely terminated and all local data
              cleared.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

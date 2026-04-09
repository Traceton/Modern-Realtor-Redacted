"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";

export default function AuthError() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const error = searchParams.get("error");

  const getErrorMessage = (errorCode) => {
    switch (errorCode) {
      case "Configuration":
        return "There was a problem with the authentication configuration.";
      case "AccessDenied":
        return "Access denied. You don't have permission to sign in.";
      case "Verification":
        return "The sign in link is no longer valid. It may have expired or been used already.";
      case "Default":
        return "An unexpected error occurred during sign in.";
      default:
        return "An authentication error occurred. Please try again.";
    }
  };

  const getErrorTitle = (errorCode) => {
    switch (errorCode) {
      case "Configuration":
        return "Configuration Error";
      case "AccessDenied":
        return "Access Denied";
      case "Verification":
        return "Invalid Link";
      case "Default":
        return "Authentication Error";
      default:
        return "Sign In Error";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">TMR</span>
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
          {getErrorTitle(error)}
        </h2>

        <p className="mt-2 text-center text-sm text-slate-300">
          We encountered a problem signing you in
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 py-8 px-6 shadow-2xl sm:rounded-2xl">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-xl bg-red-900/20 border border-red-800/50 mb-4">
              <ExclamationTriangleIcon className="h-8 w-8 text-red-400" />
            </div>

            <h3 className="text-lg font-medium text-white mb-2">
              Unable to sign you in
            </h3>

            <p className="text-sm text-slate-300 mb-6">
              {getErrorMessage(error)}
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
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">
            If you continue to have problems, please{" "}
            <a
              href="/unprotected/getHelp"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

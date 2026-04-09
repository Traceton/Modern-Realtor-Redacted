"use client";
import { useState, useEffect } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  InformationCircleIcon,
  CheckCircleIcon,
} from "@heroicons/react/20/solid";
import Image from "next/image";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [signInEmailSent, setSignInEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  useEffect(() => {
    // Check if user is already signed in
    getSession().then((session) => {
      if (session) {
        router.push(callbackUrl);
      }
    });
  }, [router, callbackUrl]);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("email", {
        email: email.toLowerCase().trim(),
        redirect: false,
        callbackUrl,
      });

      if (result?.ok) {
        setSignInEmailSent(true);
      } else if (result?.error) {
        setError("Failed to send sign-in email. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Logo */}
        <div className="flex justify-center">
          <Image
            src="/logos/full_logo_transparent.png"
            alt="The Modern Realtor"
            width={220}
            height={64}
            className="h-24 w-auto"
          />
        </div>

        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
          Welcome Back
        </h2>
        <p className="mt-2 text-center text-sm text-slate-300">
          Sign in to your account to continue
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 py-8 px-6 shadow-2xl sm:rounded-2xl">
          {!signInEmailSent ? (
            <form className="space-y-6" onSubmit={handleSignIn}>
              {error && (
                <div className="rounded-lg bg-red-900/20 border border-red-800/50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <InformationCircleIcon className="h-5 w-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-300">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-3 border border-slate-600 rounded-xl bg-slate-900/50 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin -ml-1 mr-3 h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                      Sending magic link...
                    </div>
                  ) : (
                    "Send magic link"
                  )}
                </button>
              </div>

              <div className="text-center">
                <p className="text-xs text-slate-400">
                  We&apos;ll send you a secure link to sign in without a
                  password
                </p>
              </div>
            </form>
          ) : (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-xl bg-green-900/20 border border-green-800/50 mb-4">
                <CheckCircleIcon className="h-6 w-6 text-green-400" />
              </div>

              <h3 className="text-lg font-medium text-white mb-2">
                Check your email
              </h3>

              <p className="text-sm text-slate-300 mb-6">
                We&apos;ve sent a magic link to{" "}
                <span className="font-medium text-white">{email}</span>
              </p>

              <div className="rounded-lg bg-slate-700/30 border border-slate-600/50 p-4">
                <p className="text-xs text-slate-400 text-left">
                  <strong className="text-slate-300">Having trouble?</strong>
                  <br />
                  • Check your spam folder
                  <br />
                  • Make sure you entered the correct email
                  <br />• Try signing in again if the link doesn&apos;t arrive
                </p>
              </div>

              <button
                onClick={() => {
                  setSignInEmailSent(false);
                  setEmail("");
                  setError("");
                }}
                className="mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200"
              >
                Try a different email
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">
            By signing in, you agree to our{" "}
            <a
              href="/terms"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/privacy"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

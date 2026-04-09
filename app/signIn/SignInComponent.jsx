"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SignInComponent() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the new custom sign-in page
    router.push("/auth/signin");
  }, [router]);

  // Show loading state while redirecting
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">TMR</span>
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
          Redirecting...
        </h2>

        <div className="mt-8 flex justify-center">
          <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

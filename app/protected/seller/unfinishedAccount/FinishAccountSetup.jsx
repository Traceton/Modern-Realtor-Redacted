"use client";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingPage from "@/app/components/auth/LoadingPage";

export default function FinishAccountSetup({ session }) {
  const router = useRouter();
  let button = null;

  if (session.data.user.roleId == 4) {
    button = (
      <button
        onClick={() => {
          signOut({ redirect: false }).then(() =>
            router.push(
              `/unprotected/newSeller/newAddress/${session.data.user.id}/${session.data.user.email}`
            )
          );
        }}
        className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
      >
        Enter address information <span aria-hidden="true"></span>
      </button>
    );
  } else if (session.data.user.roleId == 5) {
    button = (
      <button
        onClick={() => {
          signOut({ redirect: false }).then(() =>
            router.push(
              `/unprotected/newBuyer/newBuyerInfo/${session.data.user.id}/${session.data.user.email}`
            )
          );
        }}
        className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
      >
        Enter Home Search information <span aria-hidden="true"></span>
      </button>
    );
  } else if (session.data.user.roleId == 6) {
    if (session.data.user.finishedSellerOnboarding == false) {
      button = (
        <button
          onClick={() => {
            signOut({ redirect: false }).then(() =>
              router.push(
                `/unprotected/newBuyerAndSeller/newAddress/${session.data.user.id}/${session.data.user.email}`
              )
            );
          }}
          className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
        >
          Enter address information <span aria-hidden="true"></span>
        </button>
      );
    } else {
      button = (
        <button
          onClick={() => {
            signOut({ redirect: false }).then(() =>
              router.push(
                `/unprotected/newBuyerAndSeller/newBuyerInfo/${session.data.user.id}/${session.data.user.email}`
              )
            );
          }}
          className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
        >
          Enter Home Search information <span aria-hidden="true"></span>
        </button>
      );
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          We need some more information
        </h1>
        {/* replace with support page */}
        <p className="mt-6 text-base leading-7 text-white">
          Please finish creating your account. If you believe this is an error,
          please contact support at {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <div className="text-sm font-semibold text-white  p-2 m-2 rounded-lg hover:text-indigo-400">
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              type="button"
              className="rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              Sign Out
            </button>
          </div>
          {button}
        </div>
      </div>
    </main>
  );
}

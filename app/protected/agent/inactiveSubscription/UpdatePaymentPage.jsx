"use client";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingPage from "@/app/components/auth/LoadingPage";

export default function UpdatePaymentPage({ session }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  let button = null;

  useEffect(() => {
    const getUser = async () => {
      const response = await fetch(
        `/api/protected/users/agentById/${session.data.user.id}`
      );
      const data = await response.json();
      setUser(data.user);
    };
    getUser();
  }, [session.data.user.id]);

  if (!user) {
    return <LoadingPage />;
  }

  if (
    session.data.user.stripeSubscriptionStatus == null &&
    user.agentInfo == null
  ) {
    button = (
      <button
        onClick={() => {
          signOut({ redirect: false }).then(() =>
            router.push(
              `/unprotected/newAgent/newAgentInfo/${session.data.user.id}/${user.stripeCustomerId}`
            )
          );
        }}
        className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
      >
        Finish sign up <span aria-hidden="true"></span>
      </button>
    );
  } else if (
    session.data.user.stripeSubscriptionStatus == null &&
    user.agentInfo != null
  ) {
    button = (
      <button
        onClick={() => {
          signOut({ redirect: false }).then(() =>
            router.push(
              `/unprotected/newAgent/checkout/${session.data.user.id}/${user.stripeCustomerId}`
            )
          );
        }}
        className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
      >
        Finish your payment
        <span aria-hidden="true"></span>
      </button>
    );
  } else {
    button = (
      <a
        target="_blank"
        href={`${process.env.NEXT_PUBLIC_STRIPE_CUSTOMER_PORTAL_LINK}?prefilled_email=${session.data.user.email}`}
        className="text-sm font-semibold text-white border p-2 m-2 rounded-lg hover:text-indigo-400"
      >
        Manage on Stripe
        <span aria-hidden="true"></span>
      </a>
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Your subscription is inactive
        </h1>
        {/* replace with support page */}
        <p className="mt-6 text-base leading-7 text-white">
          Please update your payment information to continue using our services.
          If you believe this is an error, please contact support at{" "}
          {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <div className="text-sm font-semibold text-white  p-2 m-2 rounded-lg hover:text-indigo-400">
            <button
              onClick={() => router.push(`/api/auth/signout`)}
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

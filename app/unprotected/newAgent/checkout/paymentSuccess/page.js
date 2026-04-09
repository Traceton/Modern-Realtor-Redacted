"use client";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function PaymentSuccess() {
  const [email, setEmail] = useState("");
  const hasSignedIn = useRef(false);
  const searchParams = useSearchParams();
  const stripeCustomerId = searchParams.get("stripeCustomerId");
  const agentId = searchParams.get("agentId");
  // Example return URL includes the Stripe status query parameters.
  useEffect(() => {
    if (hasSignedIn.current) return;

    hasSignedIn.current = true;

    let getUser = async () => {
      if (!agentId) {
        throw new Error("No agentId found");
      }
      const response = await fetch(
        `/api/unprotected/unverifiedUsers/agent/getEmailOnly/${agentId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (response) {
        const data = await response.json();
        if (data.email?.email) {
          setEmail(data.email.email);

          // Send sign-in email first
          const signInResult = await signIn("email", {
            email: data.email.email,
            redirect: false,
          });
          console.log("Sign-in result:", signInResult);

          // Send license verification email (don't block on this)
          fetch(
            `/api/unprotected/unverifiedUsers/agent/sendVerificationEmail/${agentId}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
            },
          ).catch((error) => {
            console.error("Failed to send verification email:", error);
          });
        } else {
          let reportResponse = await fetch(`/api/unprotected/reports`, {
            method: "POST",
            body: JSON.stringify({
              email: data.email.email,
              phoneNumber: "10",
              description: `Stripe customer id: ${stripeCustomerId}. signIn email could not be sent.`,
              internal: true,
            }),
            headers: {
              "Content-Type": "application/json",
            },
          });
          if (reportResponse.ok) {
            throw new Error("No email found");
          } else {
            throw new Error("No email found and report not created");
          }
        }
      }
    };

    getUser();
  }, [agentId, stripeCustomerId]);

  return (
    <main className="grid min-h-screen place-items-center bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Payment Successful!
        </h1>
        <p className="mt-6 text-base leading-7 text-white">
          Please check your email and confirm your address to sign in. If you
          don&apos;t recieve an email
          <Link
            target="_blank"
            href={`/api/auth/signin/email?email=${email || ""}`}
            className="font-bold text-white"
          >
            {" "}
            log in here. <span aria-hidden="true">&rarr;</span>
          </Link>
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button
            onClick={() => {
              navigator.clipboard.writeText(`${stripeCustomerId}`);
              alert("Confirmation number copied to clipboard");
            }}
            className="text-sm font-semibold text-white border p-2 m-2 rounded-lg"
          >
            Confirmation number: {stripeCustomerId}{" "}
            <span aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </main>
  );
}

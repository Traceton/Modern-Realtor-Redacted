"use client";
import { HeartIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function OfferAccepted({ agentId }) {
  return (
    <main className="relative isolate min-h-screen">
      <img
        alt=""
        // src="https://images.unsplash.com/photo-1551298328-a2f5d9f0b010?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        src={`/images/landingPageBackgroundPhoto.jpeg`}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />
      <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Offer Accepted!
        </h1>
        <p className="mt-4 text-base text-white/70 sm:mt-6">
          Your new realtor will be in contact with you soon. Feel free to
          contact them at any time.
        </p>
        <p className="mt-4 text-base text-white/70 sm:mt-6">
          We hope our platform has made things a little easier for you.{" "}
          <HeartIcon className="h-5 w-5 inline-block text-red-500" />
        </p>
        {agentId ? (
          <div className="flex flex-row ">
            <div className="self-center w-full">
              <div className="mt-10 flex justify-center">
                <Link
                  href={`/protected/agentProfile/${agentId}`}
                  className="font-bold text-white"
                >
                  {" "}
                  View Realtor Profile <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        {/* <div className="mt-10 flex justify-center">
      <a href="#" className="text-sm font-semibold leading-7 text-white">
        <span aria-hidden="true">&larr;</span> Back
      </a>
    </div> */}
      </div>
    </main>
  );
}

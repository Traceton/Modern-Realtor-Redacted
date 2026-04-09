"use client";

import { HeartIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function ProfilePictureURLInfo() {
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
          Update your profile picture
        </h1>
        <p className="mt-4 text-base text-white/70 sm:mt-6">
          1. Navigate to one of your social media profiles.
        </p>
        <p className="mt-4 text-base text-white/70 sm:mt-6">
          2. Right-click on your profile picture and select &quot;Copy image
          address&quot;
        </p>
        <p className="mt-4 text-base text-white/70 sm:mt-6">
          3. On{" "}
          <Link
            target="_blank"
            href="/protected/myAccount"
            className="font-bold text-white"
          >
            {" "}
            your account page
          </Link>
          , paste the URL into the input field labeled &quot;Profile picture
          URL&quot;.
        </p>

        {/* <div className="mt-10 flex justify-center">
    <a href="#" className="text-sm font-semibold leading-7 text-white">
      <span aria-hidden="true">&larr;</span> Back
    </a>
  </div> */}
      </div>
    </main>
  );
}

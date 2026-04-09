"use client";
import { HeartIcon } from "@heroicons/react/20/solid";

export default function GuaranteeContent() {
  return (
    <main className="relative isolate min-h-screen flex bg-gray-900">
      <img
        alt=""
        src="https://images.unsplash.com/photo-1728785954407-03ded8e30ff3?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        // src={`/images/landingPageBackgroundPhoto.jpeg`}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />
      <div className="mx-auto max-w-7xl w-3/4 px-6 py-32 text-center sm:py-40 lg:px-8 self-center backdrop-blur-sm rounded-xl flex flex-col">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Money Back Guarantee
        </h1>
        <p className="mt-4 text-base text-white sm:mt-6 md:w-3/4 self-center">
          If you&apos;re not completely satisfied with our platform, we&apos;ll
          refund your subscription. Your success is our priority, and we stand
          behind our service 100%.
        </p>
        <p className="mt-4 text-base text-white sm:mt-6">
          We hope you&apos;ll give us a chance.{" "}
          <HeartIcon className="h-5 w-5 inline-block text-red-500" />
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

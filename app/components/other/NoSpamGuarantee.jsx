import Link from "next/link";
import React from "react";

export default function NoSpamGuarantee({ internal }) {
  let link = null;
  if (internal === true) {
    link = (
      <Link
        target="_blank"
        href="/protected/getHelpInternal"
        className="font-bold text-white"
      >
        {" "}
        Report un-authorized contact <span aria-hidden="true">&rarr;</span>
      </Link>
    );
  } else {
    link = (
      <Link
        target="_blank"
        href="/unprotected/getHelp"
        className="font-bold text-white"
      >
        {" "}
        Report un-authorized contact <span aria-hidden="true">&rarr;</span>
      </Link>
    );
  }

  return (
    <main className="relative isolate min-h-screen">
      <img
        alt=""
        src="https://images.unsplash.com/photo-1655609823214-e4feb6521508?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />
      <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          No Spam Guarantee
        </h1>
        <p className="mt-4 text-base text-white/90 sm:mt-6">
          We do our absolute best to keep your contact info hidden from realtors
          until youre ready to share it. If you havent clicked the (Allow
          realtor to contact me) button on a certain realtors profile, You
          should never get contacted by that realtor. We never sell your info to
          third parties.
        </p>
        {link}
      </div>
    </main>
  );
}

"use client";

import WaitlistFaqSection from "./WaitlistFaqSection";
import WaitlistFormSection from "./WaitlistFormSection";

export default function WaitlistComponent() {
  return (
    <div className="bg-gray-900">
      <main className="relative isolate">
        {/* Background */}
        <div
          className="absolute inset-x-0 top-4 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
          aria-hidden="true"
        >
          <div
            className="aspect-[1108/632] w-[69.25rem] flex-none bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-25"
            style={{
              clipPath:
                "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
            }}
          />
        </div>

        {/* Header section */}
        <div className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl pt-24 text-center sm:pt-40">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              The Modern Realtor
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              A new way of buying and selling homes. Out with the old, in with
              the new. Unless you don&apos;t want to save any money? Then stick
              with the old.
            </p>
          </div>
        </div>

        {/* Content section */}
        <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-8 text-base leading-7 text-gray-300 lg:max-w-none lg:grid-cols-2">
              <div>
                <p>
                  The expectation of 3% commission for every real estate
                  transaction is over. It&apos;s never been easier to buy and
                  sell homes, and commisions should reflect that.
                </p>
                <p className="mt-8">
                  While we believe in the value of real estate agents, we also
                  believe that the traditional 3% commission is outdated. But
                  you can still make a great living with us. We have a abundant
                  number of homeowners and buyers waiting for you.
                </p>
              </div>
              <div>
                <p>
                  We match realtors with clients who are ready to buy or sell.
                  While they may make less per transaction, they can make up for
                  it with volume. Additionally, We give realtors a chance to
                  make sure they are the best fit for the client.
                </p>
                <p className="mt-8">
                  Commercial real estate support is coming soon. We are working
                  hard to bring the same level of support to commercial real
                  estate as we do for residential. Stay tuned.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* <WaitlistFormSection /> */}
        <WaitlistFaqSection />
      </main>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import HowItWorks from "./HowItWorks";

const stats = [
  // { id: 1, name: "Get Pre-Approved", url: "/getPreApproved" },
  { id: 1, name: "I'm Selling", url: "/unprotected/newSeller/newUser" },
  { id: 2, name: "I'm Buying", url: "/unprotected/newBuyer/newUser" },
  {
    id: 3,
    name: "I'm Selling and Buying",
    url: "/unprotected/newBuyerAndSeller/newUser",
  },
];

export default function LandingPageComponent() {
  let session = useSession({ required: false });
  const router = useRouter();
  const isBrowser = () => typeof window !== "undefined"; //The approach recommended by Next.js

  function scrollToBottom() {
    if (!isBrowser()) return;
    window.scrollTo({ top: 1080, behavior: "smooth" });
  }

  useEffect(() => {
    let redirectUser = async () => {
      if (session.status === "authenticated") {
        if (session.data.user.roleId == 1) {
          // Super Admin
          let href = "/superAdmin/users/main";
          router.push(href);
        } else if (session.data.user.roleId == 2) {
          // Regional Admin
          let href = "/protected/regionalAdminDashboard";
          router.push(href);
        } else if (session.data.user.roleId == 3) {
          // Agent
          let href = "/protected/agent/sellers";
          router.push(href);
        } else if (session.data.user.roleId == 4) {
          // seller
          let href = `/protected/seller`;
          router.push(href);
        } else if (session.data.user.roleId == 5) {
          // buyer
          let href = `/protected/buyer`;
          router.push(href);
        } else if (session.data.user.roleId == 6) {
          // buyer or seller
          let href = `/protected/buyerAndSeller`;
          router.push(href);
        }
      }
    };
    redirectUser();
  }, [router, session.status, session]);

  return (
    <div className="bg-gray-900">
      <div className="relative isolate overflow-hidden pb-10 xs:pb-0 xs:p-2">
        <img
          // src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2830&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
          // src="https://images.unsplash.com/photo-1551298328-a2f5d9f0b010?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          src={`/images/landingPageBackgroundPhoto.jpeg`}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>

        {session.status !== "authenticated" ? (
          <div className="flex flex-1 justify-between">
            {/* <h1 className=" text-start text-xl m-2 p-2  font-bold tracking-normal  text-white ">
              Modern Realtor, Inc.
            </h1> */}
            <Image
              src={`/logos/full_logo_transparent.png`}
              alt={"uh oh"}
              width="220"
              height="64"
            />
            <div className="flex items-center gap-6 mr-4">
              <Link
                href="/unprotected/getHelp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium leading-6 text-gray-300 hover:text-white transition-colors"
              >
                Need Help?
              </Link>
              <a
                href="/api/auth/signin"
                className="rounded-md bg-white/10 px-4 py-2 text-sm font-semibold leading-6 text-white hover:bg-white/20 transition-all ring-1 ring-white/20"
              >
                Log in <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        ) : null}

        <div className="mx-auto max-w-7xl py-16 sm:py-32 lg:py-46 min-h-screen flex flex-col justify-center">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
              Become one of our verified real estate agents.{" "}
              <Link
                href="unprotected/newAgent/newUser"
                className="font-semibold text-white"
              >
                <span className="absolute inset-0" aria-hidden="true" />
                Sign up <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <div className="text-center p-2">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-8xl">
              {/* Better Real Estate Deals. */}
              {/* Real Estate Done Right. */}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Realtors Compete For You.
              </span>
              {/* Where Realtors Compete. */}
              {/* Modern Day Real Estate. */}
            </h1>
            <p className="mt-6 text-xl md:text-2xl lg:text-3xl leading-8 text-gray-300">
              Realtors compete with each other for the chance to help you buy or
              sell a home.{" "}
              {/* <Link href="/about" className="font-bold text-white">
                {" "}
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link> */}
              <button onClick={scrollToBottom} className="font-bold text-white">
                {" "}
                Learn more <span aria-hidden="true">&rarr;</span>
              </button>
            </p>

            <div className="py-8 sm:py-16 lg:py-20">
              <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl lg:max-w-none">
                  <dl className="mt-8 sm:mt-16 lg:mt-20 grid grid-cols-1 gap-2 sm:gap-4 overflow-hidden rounded-3xl text-center sm:grid-cols-1 lg:grid-cols-3">
                    {stats.map((stat) => (
                      <Link key={stat.id} href={stat.url}>
                        <div className="flex flex-col bg-white/5 p-8 sm:p-12 lg:p-16 hover:bg-white/10 transition-all duration-300">
                          <dt className="text-lg sm:text-xl lg:text-2xl font-bold leading-6 sm:leading-8 text-gray-300 hover:text-white transition-colors">
                            {stat.name}
                          </dt>
                        </div>
                      </Link>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
          <div className="flex mb-6 mt-8 sm:mt-16 justify-center sm:hidden">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
              Become one of our verified agents.{" "}
              <Link
                href="unprotected/newAgent/newUser"
                className="font-semibold text-white"
              >
                <span className="absolute inset-0" aria-hidden="true" />
                Sign up <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

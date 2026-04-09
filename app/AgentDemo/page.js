"use client";
import { PaperClipIcon, XCircleIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function AgentDemo() {
  const router = useRouter();

  return (
    <div className="bg-gray-900 overflow-hidden h-[75vh]">
      <div className="relative isolate overflow-hidden xs:pb-0 xs:p-2">
        <img
          // src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2830&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
          // src="https://images.unsplash.com/photo-1551298328-a2f5d9f0b010?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          src={`/images/blue-villa.jpeg`}
          alt=""
          className="absolute inset-0 -z-10 w-full h-[75vh] object-cover"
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
        {/* <div className="hidden sm:mb-8 sm:flex sm:justify-center mt-20  overflow-hidden">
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
        </div> */}
        <div className="mx-auto max-w-7xl h-[75vh] text-center align-center justify-center flex flex-col  overflow-hidden ">
          <div className="text-center align-center justify-center flex flex-col bg-white opacity-80 rounded-md p-2 h-1/2 w-3/4 mx-auto">
            <h1 className="text-4xl font-bold tracking-tight text-black sm:text-6xl">
              {/* Better Real Estate Deals. */}
              {/* Real Estate Done Right. */}
              Modern Realtor Demo
              {/* Where Realtors Compete. */}
              {/* Modern Day Real Estate. */}
            </h1>
            <p className="mt-6 text-lg leading-8 text-black">
              Our platform connects you with serious, pre-screened buyers and
              sellers in your area, so you can focus on what you do best -
              closing deals.
              {/* <Link href="/about" className="font-bold text-white">
                {" "}
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link> */}
            </p>
          </div>
          {/* <div className="flex mb-6 mt-16 justify-center sm:hidden overflow-hidden">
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
          </div> */}
        </div>
        <div
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]  overflow-hidden"
          aria-hidden="true"
        ></div>
      </div>
    </div>
  );
}

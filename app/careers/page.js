"use client";
import { PaperClipIcon, XCircleIcon } from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Careers() {
  const router = useRouter();
  const [careersArray, setCareersArray] = useState([]);
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@themodernrealtor.com";
  const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE || "555-123-4567";
  const supportPhoneHref = `tel:${supportPhone.replace(/\D/g, "")}`;

  useEffect(() => {
    let getCareers = async () => {
      const res = await fetch(`/api/unprotected/careers`, {
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      let careersResponse = await res.json();
      if (careersResponse.error) {
        console.log(careersResponse.error);
      } else {
        setCareersArray(careersResponse.careerPostings);
      }
    };
    getCareers();
  }, []);

  return (
    <div className="bg-gray-900 min-h-screen">
      <button
        onClick={(e) => {
          e.preventDefault();
          router.back();
        }}
        className="text-sm font-semibold leading-6 text-white m-2 p-2"
      >
        <span aria-hidden="true">&larr;</span> Back
      </button>
      <div className="container mx-auto p-6">
        {careersArray && careersArray.length > 0 ? (
          <div>
            <h1 className="text-3xl font-bold mb-6 text-white">
              Career Opportunities
            </h1>
            {careersArray.map((posting, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm shadow-lg rounded-lg p-6 mb-6 border border-white/10"
              >
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white">
                    {posting.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">
                    {posting.address}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-6">
                  <dl className="divide-y divide-white/10">
                    <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                      <dt className="text-sm font-medium text-white">
                        Description
                      </dt>
                      <dd className="mt-1 text-sm text-gray-400 sm:col-span-2 sm:mt-0">
                        {posting.description}
                      </dd>
                    </div>
                    <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                      <dt className="text-sm font-medium text-white">Hours</dt>
                      <dd className="mt-1 text-sm text-gray-400 sm:col-span-2 sm:mt-0">
                        {posting.hours}
                      </dd>
                    </div>
                    <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                      <dt className="text-sm font-medium text-white">Pay</dt>
                      <dd className="mt-1 text-sm text-gray-400 sm:col-span-2 sm:mt-0">
                        {posting.pay}
                      </dd>
                    </div>

                    <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                      <dt className="text-sm font-medium text-white">Apply</dt>
                      <dd className="mt-1 text-sm text-gray-400 sm:col-span-2 sm:mt-0">
                        <p className="mb-2">
                          Call or Text 9-5 EST:{" "}
                          <a
                            href={supportPhoneHref}
                            className="text-blue-500 hover:text-blue-600 font-semibold"
                          >
                            {supportPhone}
                          </a>
                        </p>
                        <p>
                          Or email:{" "}
                          <a
                            href={`mailto:${supportEmail}`}
                            className="text-blue-500 hover:text-blue-600 font-semibold"
                          >
                            {supportEmail}
                          </a>
                        </p>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full justify-center items-center flex">
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="shrink-0">
                  <XCircleIcon
                    aria-hidden="true"
                    className="h-5 w-5 text-red-400"
                  />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    No careers available
                  </h3>
                  <div className="mt-2 text-sm text-red-700">
                    <ul role="list" className="list-disc space-y-1 pl-5">
                      <li>
                        Check back later or email {supportEmail} to inquire.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

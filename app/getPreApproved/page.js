"use client";

import BackButton from "@/app/components/other/BackButton";
import Link from "next/link";
import { useEffect, useState } from "react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function GetPreApproved() {
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");

  useEffect(() => {
    let getStates = async () => {
      const res = await fetch(`/api/unprotected/states`, {
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      let stateResponse = await res.json();
      if (stateResponse.error) {
        console.log(stateResponse.error);
        alert("There was an problem getting the states");
      } else {
        const liveStates = stateResponse.states.filter((state) => state.live);
        const updatedStates = liveStates.map((state) => {
          return state;
        });
        setStates(updatedStates);
      }
    };
    getStates();
  }, []);

  const handleStateChange = (event) => {
    setSelectedState(event.target.value);
  };

  const filteredStates = selectedState
    ? states.filter(
        (state) => state.name === selectedState && state.live === true
      )
    : states.filter((state) => state.SponsoredLender.length > 0);

  return (
    <div className="bg-gray-900 h-screen p-6">
      <BackButton />
      <h3 className="text-base font-semibold leading-7 text-white">
        Sponsored Lenders by State
      </h3>
      <p className="mt-1 max-w-2xl text-sm leading-6 text-white">
        <br /> You are not obligated to use any of these lenders to utilize our
        service; they are merely suggestions to assist you. <br />
        <Link
          target="_blank"
          className="mt-3 text-sm leading-6 text-blue-500 hover:text-blue-600"
          href={`/unprotected/getHelp`}
        >
          Need assistance? Let us know, and we&apos;ll get in touch as soon as
          possible.
        </Link>
      </p>

      <div className="mt-4 w-full sm:w-1/2 lg:w-1/3">
        <label
          htmlFor="state"
          className="block text-sm font-medium leading-6 text-white"
        >
          Select State
        </label>
        <select
          id="state"
          name="state"
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-gray-800 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          value={selectedState}
          onChange={handleStateChange}
        >
          <option value="">All States</option>
          {states.map((state) => (
            <option key={state.id} value={state.name}>
              {state.name}
              {state.SponsoredLender.length < 1
                ? " (No Sponsored Lenders)"
                : ""}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 border-t border-gray-200">
        <dl className="divide-y divide-gray-200">
          {filteredStates.map((state) => (
            <div
              key={state.id}
              className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0"
            >
              <dt className="text-sm font-medium leading-6 text-white">
                {state.name}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-white sm:col-span-2 sm:mt-0">
                {state.SponsoredLender.length > 0
                  ? state.SponsoredLender.map((lender) => (
                      <div key={lender.id} className="flex items-center">
                        <Link
                          target="_blank"
                          className="mt-3 text-sm leading-6 text-blue-500 hover:text-blue-600"
                          href={lender.url}
                        >
                          <img
                            className="m-1 p-2 bg-white rounded-lg"
                            src={`${lender.tempImageURL}`}
                            alt="Lender Logo"
                          />
                          {/* {lender.url} */}
                        </Link>
                      </div>
                    ))
                  : "No Sponsored Lenders"}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

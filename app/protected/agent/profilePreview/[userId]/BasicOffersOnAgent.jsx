import { PlusIcon } from "@heroicons/react/20/solid";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import React from "react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function BasicOffersOnAgent() {
  return (
    <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
      <button
        onClick={() => alert("Not active for profile preview.")}
        className="w-full p-8 text-center hover:bg-gray-700/50 transition-all duration-200 group"
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="rounded-full bg-gray-700/50 p-4 group-hover:bg-gray-600/50 transition-colors duration-200">
            <PlusIcon className="h-8 w-8 text-gray-400 group-hover:text-gray-300" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white group-hover:text-gray-100">
              Create New Offer
            </h3>
            <p className="mt-1 text-sm text-gray-400 group-hover:text-gray-300">
              Start a new offer negotiation with this agent
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}
